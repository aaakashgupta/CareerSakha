import mongoose from 'mongoose';
const leaderboardSchema = new mongoose.Schema(
  {
    quiz: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Quiz', 
      required: [true, 'Leaderboard entry must belong to a quiz'],
      index: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Leaderboard entry must belong to a user'],
      index: true,
    },
    score: {
      type: Number,
      required: [true, 'Score is required'],
    },
    timeTaken: {
      type: Number,
      required: [true, 'Time taken is required'],      
  },
  attempt : {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'QuizAttempt',
    required: [true, 'Reference to quiz attempt is required'],
  },
  },
  {
    timestamps: true,
  }
);

const Leaderboard = mongoose.model('Leaderboard', leaderboardSchema);
export default Leaderboard; 