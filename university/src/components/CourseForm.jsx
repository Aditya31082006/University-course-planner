import { useState, useContext } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";

import { CourseContext } from "../context/CourseContext";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function CourseForm() {
  const { addCourse } = useContext(CourseContext);

  const [course, setCourse] = useState({
    courseName: "",
    courseCode: "",
    instructor: "",
    credits: "",
    day: "",
    startTime: "",
    endTime: "",
    classroom: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCourse((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    console.log("Course Data:", course);

    if (
      course.courseName.trim() === "" ||
      course.courseCode.trim() === "" ||
      course.instructor.trim() === "" ||
      course.credits === "" ||
      course.day === "" ||
      course.startTime === "" ||
      course.endTime === "" ||
      course.classroom.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    addCourse(course);

    alert("Course Added Successfully!");

    setCourse({
      courseName: "",
      courseCode: "",
      instructor: "",
      credits: "",
      day: "",
      startTime: "",
      endTime: "",
      classroom: "",
    });
  };

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 3,
        p: 2,
      }}
    >
      <CardContent>
        <Typography variant="h5" fontWeight="bold" mb={3}>
          Add New Course
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Course Name"
              name="courseName"
              value={course.courseName}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Course Code"
              name="courseCode"
              value={course.courseCode}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Instructor"
              name="instructor"
              value={course.instructor}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="Credits"
              name="credits"
              value={course.credits}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              select
              fullWidth
              label="Day"
              name="day"
              value={course.day}
              onChange={handleChange}
            >
              {days.map((day) => (
                <MenuItem key={day} value={day}>
                  {day}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              type="time"
              label="Start Time"
              name="startTime"
              value={course.startTime}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              type="time"
              label="End Time"
              name="endTime"
              value={course.endTime}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Classroom"
              name="classroom"
              value={course.classroom}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12}>
            <Button
              variant="contained"
              size="large"
              onClick={handleSubmit}
            >
              Add Course
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

export default CourseForm;