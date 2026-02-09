# Deep Learning for Personal AI Memory

**Use Case:** Applying deep learning to personal memory systems (claude-mem, claude-visualizer)
**Date:** 2026-01-28
**Status:** Exploration

---

## Overview

Using deep learning to enhance personal AI memory and context systems:
- Custom embeddings for better retrieval
- Compression models to replace expensive LLM calls
- Pattern detection across sessions
- Unified context intelligence

---

## What Deep Learning Adds

### 1. Personalized Embeddings

**Current:** Generic embeddings (Chroma) for vector search
**With DL:** Fine-tuned embeddings on YOUR sessions/observations

```
Generic: "auth bug" ≈ "authentication error" ≈ "login issue"
Personalized: "auth bug" ≈ "SessionMiddleware timeout" ≈ "that JWT thing from Monra"
```

**Benefit:** Retrieval that understands YOUR vocabulary and project context

### 2. Compression Model

**Current:** LLM-based summarization (~$0.30/compression)
**With DL:** Small trained model (~$0.001/compression)

```
50K tokens session → 500 token observation
300x cheaper, faster, runs offline
```

### 3. Pattern Recognition

Model learns YOUR patterns:
- "You debug auth issues the same way - here's your pattern"
- "Last 3 times you touched payments, you forgot tests"
- "Your error rate increases after 8pm"

### 4. Unified Context Linking

Connect Sessions + Code Graphs + Memories + Notes with learned relationships.

---

## Implementation Guide

### Step 1: Custom Embeddings (Easiest Win)

```python
from sentence_transformers import SentenceTransformer, InputExample, losses
from torch.utils.data import DataLoader

# Start with a good base model
model = SentenceTransformer('BAAI/bge-small-en-v1.5')  # 133MB, runs on Mac

# Your training data: pairs of (anchor, positive)
train_examples = [
    InputExample(texts=["auth bug", "Fixed SessionMiddleware JWT timeout..."]),
    InputExample(texts=["payment flow", "Updated Bridge webhook handler..."]),
    # ... extract from claude-mem observations
]

train_dataloader = DataLoader(train_examples, shuffle=True, batch_size=16)
train_loss = losses.MultipleNegativesRankingLoss(model)

# Fine-tune (~10-30 min on Mac Mini)
model.fit(
    train_objectives=[(train_dataloader, train_loss)],
    epochs=3,
    warmup_steps=100,
)

model.save('my-embeddings')
```

### Step 2: Compression Model

```python
from transformers import AutoModelForSeq2SeqLM, AutoTokenizer

# Use a small model as base
model_name = "google/flan-t5-small"  # 308MB
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSeq2SeqLM.from_pretrained(model_name)

# Train on: (full_session_chunk, compressed_observation)
# Use existing Claude compressions as training data (distillation)
```

### Step 3: Pattern Detection

```python
from sklearn.cluster import KMeans
from sentence_transformers import SentenceTransformer

# Use your fine-tuned embeddings
model = SentenceTransformer('my-embeddings')

# Embed all observations
embeddings = model.encode(observations)

# Cluster
kmeans = KMeans(n_clusters=10)
clusters = kmeans.fit_predict(embeddings)

# Analyze themes per cluster
```

---

## Hardware Requirements

### Single Mac Mini

| Mac Mini | RAM | Can Run |
|----------|-----|---------|
| M1 8GB | 8GB | Embeddings, T5-small, quantized 7B (slow) |
| M1/M2 16GB | 16GB | All embeddings, T5-base, 7B models |
| M2 Pro 16GB+ | 16-32GB | 13B models, multiple experiments |
| M2 Pro/Max 32GB+ | 32GB+ | 70B quantized, serious training |

---

## Mac Mini Cluster Setup (2-3 Machines)

### Why Cluster?

- **Training:** Distribute data across machines (data parallelism)
- **Inference:** Load balance requests across nodes
- **Larger models:** Model parallelism (split model across machines)
- **Experimentation:** Run multiple experiments simultaneously

### Option 1: Simple Inference Cluster (Easiest)

Use **Ollama** with a load balancer:

```bash
# On each Mac Mini, install Ollama
curl -fsSL https://ollama.com/install.sh | sh

# Run the same model on each
ollama run llama3.2:8b

# Use nginx or HAProxy to load balance
# requests across machines
```

**nginx.conf:**
```nginx
upstream ollama_cluster {
    server mac-mini-1:11434;
    server mac-mini-2:11434;
    server mac-mini-3:11434;
}

server {
    listen 11434;
    location / {
        proxy_pass http://ollama_cluster;
    }
}
```

### Option 2: Distributed Training with PyTorch

```python
# train_distributed.py
import torch
import torch.distributed as dist
from torch.nn.parallel import DistributedDataParallel as DDP

def setup(rank, world_size):
    dist.init_process_group("gloo", rank=rank, world_size=world_size)

def train(rank, world_size):
    setup(rank, world_size)
    model = YourModel().to(rank)
    ddp_model = DDP(model, device_ids=[rank])
    # ... training loop
```

**Launch across machines:**
```bash
# Mac Mini 1 (master)
torchrun --nproc_per_node=1 --nnodes=3 --node_rank=0 \
    --master_addr=192.168.1.100 --master_port=29500 train_distributed.py

# Mac Mini 2
torchrun --nproc_per_node=1 --nnodes=3 --node_rank=1 \
    --master_addr=192.168.1.100 --master_port=29500 train_distributed.py

# Mac Mini 3
torchrun --nproc_per_node=1 --nnodes=3 --node_rank=2 \
    --master_addr=192.168.1.100 --master_port=29500 train_distributed.py
```

### Option 3: MLX Distributed (Apple Native)

Apple's MLX framework supports distributed training on Apple Silicon:

```python
import mlx.core as mx
import mlx.nn as nn
from mlx.utils import tree_flatten

# MLX automatically uses all available Apple Silicon
# For multi-machine, use MLX with MPI

# Install
# pip install mlx mpi4py

# Run across machines
# mpirun -np 3 -H mac1,mac2,mac3 python train_mlx.py
```

### Option 4: Ray Cluster (Most Flexible)

```bash
# On Mac Mini 1 (head node)
pip install ray
ray start --head --port=6379

# On Mac Mini 2 & 3 (worker nodes)
ray start --address='192.168.1.100:6379'
```

```python
import ray
from ray import train
from ray.train.torch import TorchTrainer

ray.init(address="auto")

trainer = TorchTrainer(
    train_func,
    scaling_config=train.ScalingConfig(
        num_workers=3,  # One per Mac Mini
        use_gpu=True,   # Uses Apple Silicon
    ),
)
result = trainer.fit()
```

### Network Setup for Cluster

```
┌─────────────────────────────────────────────────────────────┐
│                    Mac Mini Cluster                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   ┌──────────┐    ┌──────────┐    ┌──────────┐              │
│   │Mac Mini 1│    │Mac Mini 2│    │Mac Mini 3│              │
│   │  Master  │    │  Worker  │    │  Worker  │              │
│   │ 16GB M2  │    │ 16GB M2  │    │ 16GB M2  │              │
│   └────┬─────┘    └────┬─────┘    └────┬─────┘              │
│        │               │               │                     │
│        └───────────────┼───────────────┘                     │
│                        │                                     │
│              ┌─────────▼─────────┐                           │
│              │  Gigabit Switch   │                           │
│              │  (or Thunderbolt) │                           │
│              └───────────────────┘                           │
│                                                              │
│   Requirements:                                              │
│   - Same local network (Ethernet preferred)                 │
│   - SSH access between machines                             │
│   - Same Python/PyTorch versions                            │
│   - Shared storage (NFS) for datasets (optional)            │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Thunderbolt Networking (Fastest)

For lowest latency, connect Mac Minis directly via Thunderbolt:

```bash
# Creates 10Gbps+ connection between machines
# System Preferences > Network > Thunderbolt Bridge

# Assign static IPs
# Mac 1: 10.0.0.1
# Mac 2: 10.0.0.2
# Mac 3: 10.0.0.3
```

---

## Recommended Cluster Use Cases

| Task | Single Mac | Cluster Benefit |
|------|-----------|-----------------|
| Fine-tune embeddings | 30 min | 10 min (3x data parallel) |
| Train compression model | 2 hrs | 45 min |
| Run 7B inference | 1 req/sec | 3 req/sec (load balanced) |
| Run 70B model | Won't fit | Split across 3 machines |
| Multiple experiments | Sequential | Parallel |

---

## Resources

### Courses
- [fast.ai Practical Deep Learning](https://course.fast.ai/)
- [Hugging Face NLP Course](https://huggingface.co/learn/nlp-course)
- [sentence-transformers docs](https://www.sbert.net/)

### Frameworks for Mac
- [MLX](https://github.com/ml-explore/mlx) - Apple's native framework
- [Ollama](https://ollama.ai) - Easy local model serving
- [Ray](https://ray.io) - Distributed computing

### Embedding Fine-tuning
- [Training Custom Embeddings](https://www.sbert.net/docs/training/overview.html)
- [PEFT/LoRA Guide](https://huggingface.co/docs/peft)

### Papers
- [Sentence-BERT](https://arxiv.org/abs/1908.10084)
- [RAG](https://arxiv.org/abs/2005.11401)
- [LoRA](https://arxiv.org/abs/2106.09685)

---

## Timeline

```
Week 1-2: Custom Embeddings
├── Export claude-mem observations
├── Create training pairs
├── Fine-tune bge-small
└── Test retrieval improvement

Week 3-4: Compression Model
├── Export session → observation pairs
├── Fine-tune flan-t5-small
├── Compare quality to Claude
└── Measure cost savings

Week 5+: Cluster & Scale
├── Set up Mac Mini cluster
├── Distribute training
├── Run larger experiments
└── Document findings
```

---

## Related Projects

- `claude-mem` - Persistent memory compression
- `claude-visualizer` - Session/memory visualization
- `claude-sneakpeek` - Multi-agent orchestration
- `noodlbox` - Code knowledge graphs

---

*Document created 2026-01-28 from conversation exploring deep learning for personal AI memory.*
