import { useQuery } from "@tanstack/react-query";
import { getQuiz } from "../api";
import { useForm } from "react-hook-form";
import { Box, Typography, Button, Radio, RadioGroup, FormControlLabel } from "@mui/material";
import { useUser } from "../context/UserContext";
import "./_Quiz.scss";

export const Quiz = () => {
  const { data } = useQuery({ queryKey: ["quiz"], queryFn: getQuiz });
  const { register, handleSubmit } = useForm();
  const { updateScore } = useUser();

  const onSubmit = (answers: Record<string, string>) => {
    let score = 0;
    data?.forEach((q: any) => {
      if (answers[q.id] === q.correctAnswer) score += 50;
    });
    updateScore(score);
    alert(`Your score: ${score}`);
  };

  return (
    <Box className="quiz-page">
      <Typography variant="h4">Quiz</Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        {data?.map((q) => (
          <Box key={q.id} className="question-card">
            <Typography className="quiz-question">{q.question}</Typography>
            <RadioGroup>
              {q.options.map((opt) => (
                <FormControlLabel
                  key={opt}
                  value={opt}
                  control={<Radio {...register(String(q.id))} />}
                  label={opt}
                />
              ))}
            </RadioGroup>
          </Box>
        ))}
        <Button type="submit" variant="contained">
          Submit
        </Button>
      </form>
    </Box>
  );
};
