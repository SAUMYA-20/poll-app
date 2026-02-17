export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  createdAt: number;
  totalVotes: number;
}

export type PollState = {
  polls: Poll[];
  addPoll: (question: string, options: string[]) => void;
  vote: (pollId: string, optionId: string) => void;
  deletePoll: (pollId: string) => void;
};