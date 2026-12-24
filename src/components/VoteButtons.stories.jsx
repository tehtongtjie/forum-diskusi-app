import VoteButtons from './VoteButtons';

export default {
  title: 'Components/VoteButtons',
  component: VoteButtons,
  argTypes: { onVote: { action: 'vote diklik' } },
};

export const BelumVote = {
  args: {
    upVotesBy: ['user-2', 'user-3'],
    downVotesBy: ['user-4'],
    userId: 'user-1',
  },
};

export const SudahSuka = {
  args: {
    upVotesBy: ['user-1', 'user-2', 'user-3'],
    downVotesBy: ['user-4'],
    userId: 'user-1',
  },
};

export const SudahTidakSuka = {
  args: {
    upVotesBy: ['user-2', 'user-3'],
    downVotesBy: ['user-1', 'user-4'],
    userId: 'user-1',
  },
};
