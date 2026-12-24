// Nilai vote: 1 = suka, -1 = tidak suka, 0 = tidak memilih.
export function getVote(item, userId) {
  if (item.upVotesBy.includes(userId)) return 1;
  if (item.downVotesBy.includes(userId)) return -1;
  return 0;
}

// Dipakai di dalam reducer, jadi state boleh diubah langsung (dibantu Immer).
export function applyVote(item, userId, vote) {
  item.upVotesBy = item.upVotesBy.filter((id) => id !== userId);
  item.downVotesBy = item.downVotesBy.filter((id) => id !== userId);

  if (vote === 1) item.upVotesBy.push(userId);
  if (vote === -1) item.downVotesBy.push(userId);
}
