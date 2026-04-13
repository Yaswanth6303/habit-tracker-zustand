import {
  Box,
  Paper,
  Grid,
  Typography,
  Button,
  LinearProgress,
} from "@mui/material";
import useHabitStore, { type Habit } from "../store/store";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";

const HabitList = () => {
  const { habits, removeHabit, markHabitAsCompleted } = useHabitStore();
  const today = new Date().toISOString().split("T")[0];
  const getDateKey = (date: Date) => date.toISOString().split("T")[0];

  const getStreak = (habit: Habit) => {
    if (habit.completedDates.length === 0) return 0;

    const completedDatesSet = new Set(habit.completedDates);
    const currentDate = new Date();
    let streak = 0;

    while (completedDatesSet.has(getDateKey(currentDate))) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    }

    return streak;
  };

  const getLongestStreak = (habit: Habit) => {
    if (habit.completedDates.length === 0) return 0;

    const sortedDates = [...new Set(habit.completedDates)].sort();
    let longest = 1;
    let current = 1;

    for (let i = 1; i < sortedDates.length; i++) {
      const previousDate = new Date(sortedDates[i - 1]);
      const currentDate = new Date(sortedDates[i]);
      const dayDiff =
        (currentDate.getTime() - previousDate.getTime()) /
        (1000 * 60 * 60 * 24);

      if (dayDiff === 1) {
        current++;
        longest = Math.max(longest, current);
      } else {
        current = 1;
      }
    }

    return longest;
  };

  const totalHabits = habits.length;
  const completedToday = habits.filter((habit) =>
    habit.completedDates.includes(today),
  ).length;
  const longestStreak = habits.reduce(
    (maxStreak, habit) => Math.max(maxStreak, getLongestStreak(habit)),
    0,
  );

  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 4 }}>
        <Paper elevation={2} sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Habit Statistics
          </Typography>
          <Typography>Total Habits: {totalHabits}</Typography>
          <Typography>Completed Today: {completedToday}</Typography>
          <Typography>Longest Streak: {longestStreak} days</Typography>
        </Paper>

        {habits.map((habit) => (
          <Paper key={habit.id} elevation={2} sx={{ p: 2 }}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="h6">{habit.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {habit.frequency}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: 1,
                  }}
                >
                  <Button
                    variant="contained"
                    color={
                      habit.completedDates.includes(today)
                        ? "success"
                        : "primary"
                    }
                    startIcon={<CheckCircleIcon />}
                    onClick={() => markHabitAsCompleted(habit.id, today)}
                  >
                    {habit.completedDates.includes(today)
                      ? "Completed"
                      : "Mark as Completed"}
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => removeHabit(habit.id)}
                  >
                    Delete
                  </Button>
                </Box>
              </Grid>
            </Grid>

            <Box sx={{ mt: 2 }}>
              <Typography>Current Streak: {getStreak(habit)}</Typography>
              <LinearProgress
                sx={{ mt: 1 }}
                variant="determinate"
                value={(getStreak(habit) / 30) * 100}
              />
            </Box>
          </Paper>
        ))}
      </Box>
    </>
  );
};

export default HabitList;
