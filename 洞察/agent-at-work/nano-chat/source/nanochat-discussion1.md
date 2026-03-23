# Introducing nanochat: The best ChatGPT that $100 can buy

**作者：** karpathy
**来源：** https://github.com/karpathy/nanochat/discussions/1
**时间：** 2025-10-13

---

Ok so we just booted up an 8xH100 box from e.g. [Lambda GPU Cloud](https://lambda.ai/service/gpu-cloud). This is costing us about ~$24/hr, so there is no time to lose.

## Environment setup

Clone the project and install dependencies (uv, Rust/Cargo for tokenizer, etc.)

## Train the tokenizer

Uses FineWeb-EDU dataset. Vocab size 65,536 tokens. Compression ratio ~4.8 chars/token. Beats GPT-2, slightly below GPT-4 on multilingual.

## Pretraining

```
torchrun --standalone --nproc_per_node=8 -m scripts.base_train -- --depth=20
```

~560M parameters, 11.2B tokens, ~21400 steps, ~3 hours. Metric: val_bpb (bits per byte, tokenizer-invariant). Uses Muon optimizer for matrices + AdamW for embeddings.

Result: CORE 0.22 (slightly above GPT-2 large, below GPT-2 xl).

Sample completions at this stage:
- "The capital of France is Paris."
- "The opposite of hot is cold."
- Math: "If 5*x + 3 = 13, then x is a positive integer." (wrong)

## Midtraining

Dataset mixture:
- SmolTalk (460K rows general conversation)
- MMLU auxiliary_train (100K multiple choice)
- GSM8K train (8K math + tool use)

8 minutes. Teaches: special tokens, MC quiz format, tool use (Python interpreter).

Results after midtraining:
- ARC-Easy: 0.3561, ARC-Challenge: 0.2875, MMLU: 0.3111
- GSM8K: 0.0250, HumanEval: 0.0671, ChatCORE: 0.0730

## SFT (Supervised Finetuning)

7 minutes. Fixes domain mismatch (padding format). Small bump in all metrics.

Results after SFT:
- ARC-Easy: 0.3876, ARC-Challenge: 0.2807, MMLU: 0.3151
- GSM8K: 0.0455, HumanEval: 0.0854, ChatCORE: 0.0884

## RL (Reinforcement Learning)

Optional, commented out by default. GRPO on GSM8K only (~1.5 hours).
Simplified: no trust regions, no PPO ratios, GAPO-style normalization.

## Report card (final)

| Metric | BASE | MID | SFT | RL |
|---|---|---|---|---|
| CORE | 0.2219 | - | - | - |
| ARC-Challenge | - | 0.2875 | 0.2807 | - |
| ARC-Easy | - | 0.3561 | 0.3876 | - |
| GSM8K | - | 0.0250 | 0.0455 | 0.0758 |
| HumanEval | - | 0.0671 | 0.0854 | - |
| MMLU | - | 0.3111 | 0.3151 | - |
| ChatCORE | - | 0.0730 | 0.0884 | - |

Total: 3h51m, ~$92.4

## Key design notes

- `--depth` 是唯一的复杂度旋钮，其他参数自动跟随缩放
- val_bpb 比 cross-entropy loss 更好：tokenizer-invariant（不同词表大小可比较）
- Engine 类：KV Cache + prefill/decode + Python tool use sandbox
- 建议用 DeepWiki (deepwiki.com/karpathy/nanochat) 问代码问题
