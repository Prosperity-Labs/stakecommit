// foundry/src/StakeCommitMutualAid.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title StakeCommitMutualAid
 * @notice Learning commitments with mutual aid pool mechanics
 * @dev Failed stakes distribute to successful learners
 */
contract StakeCommitMutualAid {
    
    // ============================================
    // STATE VARIABLES
    // ============================================
    
    struct Commitment {
        address user;
        uint256 stakeAmount;
        uint256 totalWeeks;
        uint256 passedWeeks;
        uint256 startTime;
        address[] supporters;
        bool completed;
        bool withdrawn;
    }
    
    mapping(address => Commitment) public commitments;
    mapping(uint256 => uint256) public monthlyPoolFunds; // month => failed stakes
    mapping(uint256 => uint256) public monthlyCompleters; // month => number of completers
    
    address public owner;
    
    // ============================================
    // EVENTS
    // ============================================
    
    event Staked(
        address indexed user,
        uint256 amount,
        uint256 weeks,
        address[] supporters
    );
    
    event WeekEvaluated(
        address indexed user,
        uint256 week,
        bool passed,
        address[] supporters
    );
    
    event Completed(
        address indexed user,
        uint256 stakeReturned,
        uint256 bonusEarned,
        uint256 totalReceived
    );
    
    event Failed(
        address indexed user,
        uint256 stakeLost,
        uint256 weeksCompleted,
        uint256 weeksRequired
    );
    
    event SupporterAdded(
        address indexed user,
        address indexed supporter
    );
    
    event SupporterTipped(
        address indexed tipper,
        address indexed supporter,
        uint256 amount
    );
    
    // ============================================
    // CONSTRUCTOR
    // ============================================
    
    constructor() {
        owner = msg.sender;
    }
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }
    
    // ============================================
    // CORE FUNCTIONS
    // ============================================
    
    /**
     * @notice Stake on a learning commitment
     * @param _weeks Number of weeks (1-4)
     * @param _supporters Array of supporter addresses (optional)
     */
    function stake(
        uint256 _weeks,
        address[] memory _supporters
    ) external payable {
        require(msg.value > 0, "Must stake ETH");
        require(_weeks >= 1 && _weeks <= 4, "Weeks must be 1-4");
        require(commitments[msg.sender].stakeAmount == 0, "Already staked");
        
        commitments[msg.sender] = Commitment({
            user: msg.sender,
            stakeAmount: msg.value,
            totalWeeks: _weeks,
            passedWeeks: 0,
            startTime: block.timestamp,
            supporters: _supporters,
            completed: false,
            withdrawn: false
        });
        
        emit Staked(msg.sender, msg.value, _weeks, _supporters);
        
        // Notify supporters
        for (uint i = 0; i < _supporters.length; i++) {
            emit SupporterAdded(msg.sender, _supporters[i]);
        }
    }
    
    /**
     * @notice Owner evaluates a week's submission
     * @param user Address of learner
     * @param week Week number (1-4)
     * @param passed Whether they passed this week
     */
    function evaluate(
        address user,
        uint256 week,
        bool passed
    ) external onlyOwner {
        Commitment storage c = commitments[user];
        require(c.stakeAmount > 0, "No commitment found");
        require(!c.completed, "Already completed");
        require(week <= c.totalWeeks, "Invalid week");
        
        if (passed) {
            c.passedWeeks++;
        }
        
        emit WeekEvaluated(user, week, passed, c.supporters);
    }
    
    /**
     * @notice Complete commitment and withdraw funds
     * @dev Called by learner after all weeks evaluated
     */
    function completeAndWithdraw() external {
        Commitment storage c = commitments[msg.sender];
        require(c.stakeAmount > 0, "No commitment");
        require(!c.withdrawn, "Already withdrawn");
        
        uint256 currentMonth = getCurrentMonth();
        
        // Calculate pass rate
        uint256 passRate = (c.passedWeeks * 100) / c.totalWeeks;
        
        if (passRate >= 75) {
            // SUCCESS: 3/4 or 4/4 weeks passed
            c.completed = true;
            c.withdrawn = true;
            
            // Track as completer for pool distribution
            monthlyCompleters[currentMonth]++;
            
            // Calculate returns
            uint256 stakeReturn = c.stakeAmount;
            uint256 bonus = calculateMonthlyBonus(currentMonth);
            uint256 total = stakeReturn + bonus;
            
            // Transfer funds
            payable(msg.sender).transfer(total);
            
            emit Completed(msg.sender, stakeReturn, bonus, total);
            
        } else {
            // FAILED: Less than 75% pass rate
            c.completed = false;
            c.withdrawn = true;
            
            // Add failed stake to mutual aid pool
            monthlyPoolFunds[currentMonth] += c.stakeAmount;
            
            emit Failed(msg.sender, c.stakeAmount, c.passedWeeks, c.totalWeeks);
        }
    }
    
    /**
     * @notice Add a supporter to an existing commitment
     * @param supporter Address to add as supporter
     */
    function addSupporter(address supporter) external {
        Commitment storage c = commitments[msg.sender];
        require(c.stakeAmount > 0, "No commitment");
        require(!c.completed, "Already completed");
        
        c.supporters.push(supporter);
        emit SupporterAdded(msg.sender, supporter);
    }
    
    /**
     * @notice Tip a supporter who helped you
     * @param supporter Address of supporter to tip
     */
    function tipSupporter(address supporter) external payable {
        require(msg.value > 0, "Must send ETH");
        payable(supporter).transfer(msg.value);
        emit SupporterTipped(msg.sender, supporter, msg.value);
    }
    
    // ============================================
    // VIEW FUNCTIONS
    // ============================================
    
    /**
     * @notice Calculate bonus from monthly mutual aid pool
     * @param month Month identifier
     * @return Bonus amount in wei
     */
    function calculateMonthlyBonus(uint256 month) public view returns (uint256) {
        uint256 poolFunds = monthlyPoolFunds[month];
        uint256 completers = monthlyCompleters[month];
        
        if (completers == 0) return 0;
        
        // Divide pool equally among all completers
        return poolFunds / completers;
    }
    
    /**
     * @notice Get current month identifier
     * @return Month as uint256 (YYYYMM format)
     */
    function getCurrentMonth() public view returns (uint256) {
        // Simplified: use timestamp / 30 days
        // In production, use proper date library
        return block.timestamp / 30 days;
    }
    
    /**
     * @notice Get pool stats for current month
     * @return poolFunds Total failed stakes this month
     * @return completers Number of successful completers
     * @return estimatedBonus Estimated bonus per completer
     */
    function getMonthlyPoolStats() external view returns (
        uint256 poolFunds,
        uint256 completers,
        uint256 estimatedBonus
    ) {
        uint256 currentMonth = getCurrentMonth();
        poolFunds = monthlyPoolFunds[currentMonth];
        completers = monthlyCompleters[currentMonth];
        estimatedBonus = calculateMonthlyBonus(currentMonth);
    }
    
    /**
     * @notice Get commitment details
     * @param user Address of learner
     * @return Commitment struct
     */
    function getCommitment(address user) external view returns (
        address userAddr,
        uint256 stakeAmount,
        uint256 totalWeeks,
        uint256 passedWeeks,
        uint256 startTime,
        address[] memory supporters,
        bool completed,
        bool withdrawn
    ) {
        Commitment memory c = commitments[user];
        return (
            c.user,
            c.stakeAmount,
            c.totalWeeks,
            c.passedWeeks,
            c.startTime,
            c.supporters,
            c.completed,
            c.withdrawn
        );
    }
    
    /**
     * @notice Get progress percentage
     * @param user Address of learner
     * @return Progress as percentage (0-100)
     */
    function getProgress(address user) external view returns (uint256) {
        Commitment memory c = commitments[user];
        if (c.totalWeeks == 0) return 0;
        return (c.passedWeeks * 100) / c.totalWeeks;
    }
    
    /**
     * @notice Check if user has commitment
     * @param user Address to check
     * @return True if has active commitment
     */
    function hasCommitment(address user) external view returns (bool) {
        return commitments[user].stakeAmount > 0;
    }
    
    // ============================================
    // ADMIN FUNCTIONS
    // ============================================
    
    /**
     * @notice Emergency withdraw (admin only)
     * @dev Only for recovering stuck funds
     */
    function emergencyWithdraw() external onlyOwner {
        payable(owner).transfer(address(this).balance);
    }
    
    /**
     * @notice Transfer ownership
     * @param newOwner New owner address
     */
    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "Invalid address");
        owner = newOwner;
    }
}
