import numpy as np


def masked_attention(Q, K, V):
    d_k = Q.shape[1]
    scores = Q @ K.T / np.sqrt(d_k)
    T = Q.shape[0]
    future = np.triu(np.ones((T, T), dtype=bool), k=1)
    scores = np.where(future, -np.inf, scores)
    scores = scores - scores.max(axis=1, keepdims=True)
    e = np.exp(scores)
    weights = e / e.sum(axis=1, keepdims=True)
    return weights @ V, weights


def make_qkv():
    rng = np.random.default_rng(0)
    return (rng.normal(size=(4, 4)), rng.normal(size=(4, 4)),
            rng.normal(size=(4, 4)), rng)


def test_weights_sum_to_one_and_future_is_zero():
    Q, K, V, _ = make_qkv()
    _, weights = masked_attention(Q, K, V)
    np.testing.assert_allclose(weights.sum(axis=1), np.ones(4))
    assert weights[0, 1] == 0 and weights[0, 3] == 0
    assert weights[1, 2] == 0 and weights[2, 3] == 0
    assert weights[0, 0] == 1.0


def test_future_token_isolation():
    Q, K, V, rng = make_qkv()
    out, _ = masked_attention(Q, K, V)
    K2, V2 = K.copy(), V.copy()
    K2[-1] = rng.normal(size=4) * 5
    V2[-1] = rng.normal(size=4) * 5
    out2, _ = masked_attention(Q, K2, V2)
    np.testing.assert_allclose(out[:3], out2[:3])
    assert not np.allclose(out[3], out2[3])
