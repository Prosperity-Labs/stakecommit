// lib/opik/dataset-setup.ts
// Setup Opik dataset for experiments

import { Opik } from "opik";
import { testDataset, TestExample } from "../data/test-dataset";

const DATASET_NAME = "stakecommit-test-20";

// Initialize Opik client
function getOpikClient() {
  return new Opik({
    apiKey: process.env.OPIK_API_KEY!,
    workspaceName: process.env.OPIK_WORKSPACE!,
    projectName: "stakecommit",
  });
}

// Dataset item type for Opik (must have index signature for DatasetItemData compatibility)
// Note: Opik requires UUIDs for item IDs, so we store our original ID in example_id
export interface DatasetItem {
  [key: string]: unknown;
  example_id: string; // Our original ID (auth_1, game_1, etc.)
  input: string;
  expected_label: "authentic" | "gaming" | "edge";
  expected_scores: {
    authenticity: number;
    depth: number;
    application: number;
    progress: number;
  };
  notes: string;
}

/**
 * Create or get the test dataset in Opik
 * Uploads our 20 labeled examples for experiment tracking
 */
export async function setupDataset() {
  const client = getOpikClient();

  console.log(`Setting up dataset: ${DATASET_NAME}`);

  // Get or create the dataset
  const dataset = await client.getOrCreateDataset<DatasetItem>(DATASET_NAME);

  // Transform test examples to dataset items
  // Note: We don't provide id - Opik will generate UUIDs
  // Our original IDs are stored in example_id for reference
  const items: DatasetItem[] = testDataset.map((example: TestExample) => ({
    example_id: example.id,
    input: example.text,
    expected_label: example.label,
    expected_scores: example.expected,
    notes: example.notes,
  }));

  // Insert items (Opik auto-deduplicates by id)
  await dataset.insert(items);

  console.log(`Dataset "${DATASET_NAME}" ready with ${items.length} items`);

  return dataset;
}

/**
 * Get existing dataset (for running experiments)
 */
export async function getDataset() {
  const client = getOpikClient();
  return client.getOrCreateDataset<DatasetItem>(DATASET_NAME);
}

/**
 * Get Opik client instance
 */
export { getOpikClient };
