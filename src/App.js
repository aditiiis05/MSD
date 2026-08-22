import React from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import "./App.css";

// ==========================================
// SUBJECT MARKS
// ==========================================

const subjects = [
  {
    name: "Compiler Design",
    marks: 53,
    maxMarks: 100,
  },
  {
    name: "Structured Database",
    marks: 45,
    maxMarks: 100,
  },
  {
    name: "Scripting Concepts",
    marks: 40,
    maxMarks: 50,
  },
  {
    name: "Fundamentals of Business Intelligence",
    marks: 40,
    maxMarks: 100,
  },
  {
    name: "Data Visualization Techniques",
    marks: 88,
    maxMarks: 100,
  },
  {
    name: "Prompt Engineering",
    marks: 85,
    maxMarks: 100,
  },
  {
    name: "Mobile Application Development",
    marks: 40,
    maxMarks: 50,
  },
];

// ==========================================
// PASSING PERCENTAGE
// ==========================================

const PASSING_PERCENTAGE = 40;

// ==========================================
// GRADING FUNCTION
// ==========================================

function getGrade(percentage) {
  if (percentage >= 90) {
    return {
      grade: "A+",
      color: "success",
      className: "grade-green",
    };
  }

  if (percentage >= 80) {
    return {
      grade: "A",
      color: "success",
      className: "grade-green",
    };
  }

  if (percentage >= 70) {
    return {
      grade: "B",
      color: "warning",
      className: "grade-orange",
    };
  }

  if (percentage >= 60) {
    return {
      grade: "C",
      color: "warning",
      className: "grade-yellow",
    };
  }

  if (percentage >= 40) {
    return {
      grade: "D",
      color: "warning",
      className: "grade-yellow",
    };
  }

  return {
    grade: "F",
    color: "error",
    className: "grade-red",
  };
}

// ==========================================
// APP
// ==========================================

function App() {
  // ========================================
  // TOTAL MARKS
  // ========================================

  const totalMarks = subjects.reduce(
    (total, subject) => total + subject.marks,
    0
  );

  // ========================================
  // TOTAL MAXIMUM MARKS
  // ========================================

  const totalMaxMarks = subjects.reduce(
    (total, subject) => total + subject.maxMarks,
    0
  );

  // ========================================
  // OVERALL PERCENTAGE
  // ========================================

  const percentage = (totalMarks / totalMaxMarks) * 100;

  // ========================================
  // OVERALL GRADE
  // ========================================

  const overall = getGrade(percentage);

  // ========================================
  // PASSED SUBJECTS
  // ========================================

  const passedSubjects = subjects.filter((subject) => {
    const subjectPercentage =
      (subject.marks / subject.maxMarks) * 100;

    return subjectPercentage >= PASSING_PERCENTAGE;
  }).length;

  // ========================================
  // FAILED SUBJECTS
  // ========================================

  const failedSubjects =
    subjects.length - passedSubjects;

  // ========================================
  // OVERALL PASS / FAIL
  // ========================================

  const overallPassed = failedSubjects === 0;

  return (
    <Box className="dashboard">

      <Container maxWidth="lg" sx={{ py: 5 }}>

        {/* =====================================
            HEADER
        ====================================== */}

        <Box className="dashboard-header">

          <Typography
            variant="h3"
            className="dashboard-title"
          >
            Student Grading Dashboard
          </Typography>

          <Typography
            variant="body1"
            className="dashboard-subtitle"
          >
            View your marks, grades and overall academic performance.
          </Typography>

        </Box>

        {/* =====================================
            SUMMARY CARDS
        ====================================== */}

        <Grid container spacing={3}>

          {/* TOTAL MARKS */}

          <Grid item xs={12} sm={6} md={3}>

            <Card className="summary-card">

              <CardContent>

                <Typography className="summary-label">
                  Total Marks
                </Typography>

                <Typography className="summary-number">
                  {totalMarks}
                </Typography>

                <Typography className="summary-small">
                  Out of {totalMaxMarks}
                </Typography>

              </CardContent>

            </Card>

          </Grid>

          {/* OVERALL PERCENTAGE */}

          <Grid item xs={12} sm={6} md={3}>

            <Card className="summary-card">

              <CardContent>

                <Typography className="summary-label">
                  Overall Percentage
                </Typography>

                <Typography className="summary-number">
                  {percentage.toFixed(2)}%
                </Typography>

                <Typography className="summary-small">
                  Overall performance
                </Typography>

              </CardContent>

            </Card>

          </Grid>

          {/* PASSED SUBJECTS */}

          <Grid item xs={12} sm={6} md={3}>

            <Card className="summary-card">

              <CardContent>

                <Typography className="summary-label">
                  Passed Subjects
                </Typography>

                <Typography
                  className="summary-number"
                  sx={{
                    color: "#16a34a !important",
                  }}
                >
                  {passedSubjects}
                </Typography>

                <Typography className="summary-small">
                  Out of {subjects.length} subjects
                </Typography>

              </CardContent>

            </Card>

          </Grid>

          {/* FAILED SUBJECTS */}

          <Grid item xs={12} sm={6} md={3}>

            <Card className="summary-card">

              <CardContent>

                <Typography className="summary-label">
                  Failed Subjects
                </Typography>

                <Typography
                  className="summary-number"
                  sx={{
                    color: "#dc2626 !important",
                  }}
                >
                  {failedSubjects}
                </Typography>

                <Typography className="summary-small">
                  Out of {subjects.length} subjects
                </Typography>

              </CardContent>

            </Card>

          </Grid>

        </Grid>

        {/* =====================================
            RESULT TABLE
        ====================================== */}

        <TableContainer
          component={Paper}
          className="result-container"
        >

          {/* TABLE HEADER */}

          <Box className="result-header">

            <Typography
              variant="h5"
              className="result-title"
            >
              Subject-wise Result
            </Typography>

            <Typography
              variant="body2"
              className="result-description"
            >
              Your marks, percentage, grade and result for each subject.
            </Typography>

          </Box>

          <Table>

            {/* TABLE HEADING */}

            <TableHead>

              <TableRow className="table-header">

                <TableCell className="table-header-cell">
                  Subject
                </TableCell>

                <TableCell
                  align="center"
                  className="table-header-cell"
                >
                  Marks
                </TableCell>

                <TableCell
                  align="center"
                  className="table-header-cell"
                >
                  Percentage
                </TableCell>

                <TableCell
                  align="center"
                  className="table-header-cell"
                >
                  Grade
                </TableCell>

                <TableCell
                  align="center"
                  className="table-header-cell"
                >
                  Result
                </TableCell>

              </TableRow>

            </TableHead>

            {/* TABLE BODY */}

            <TableBody>

              {subjects.map((subject, index) => {

                // Calculate percentage for each subject

                const subjectPercentage =
                  (subject.marks / subject.maxMarks) * 100;

                // Get grade

                const result =
                  getGrade(subjectPercentage);

                // Check pass/fail

                const isPassed =
                  subjectPercentage >= PASSING_PERCENTAGE;

                return (

                  <TableRow
                    key={index}
                    className="result-row"
                  >

                    {/* SUBJECT */}

                    <TableCell className="result-cell">

                      <Typography className="subject-name">
                        {subject.name}
                      </Typography>

                    </TableCell>

                    {/* MARKS */}

                    <TableCell
                      align="center"
                      className="result-cell"
                    >

                      <span className="marks">
                        {subject.marks}
                      </span>

                      <span className="max-marks">
                        {" / "}
                        {subject.maxMarks}
                      </span>

                    </TableCell>

                    {/* PERCENTAGE */}

                    <TableCell
                      align="center"
                      className="result-cell"
                    >

                      <Typography fontWeight="600">
                        {subjectPercentage.toFixed(2)}%
                      </Typography>

                    </TableCell>

                    {/* GRADE */}

                    <TableCell
                      align="center"
                      className="result-cell"
                    >

                      <Chip
                        label={result.grade}
                        className={`grade-chip ${result.className}`}
                      />

                    </TableCell>

                    {/* RESULT */}

                    <TableCell
                      align="center"
                      className="result-cell"
                    >

                      {isPassed ? (

                        <Chip
                          label="PASS"
                          className="pass-chip"
                        />

                      ) : (

                        <Chip
                          label="FAIL"
                          className="fail-chip"
                        />

                      )}

                    </TableCell>

                  </TableRow>

                );
              })}

            </TableBody>

          </Table>

        </TableContainer>

        {/* =====================================
            OVERALL RESULT
        ====================================== */}

        <Card
          className={`overall-card ${overall.className}`}
        >

          <CardContent className="overall-content">

            <Typography className="overall-title">
              Overall Result
            </Typography>

            <Typography className="overall-percentage">
              {percentage.toFixed(2)}%
            </Typography>

            <Chip
              label={`Grade ${overall.grade}`}
              className={`overall-grade ${overall.className}`}
            />

            <Typography className="overall-message">

              {overallPassed
                ? "🎉 Congratulations! You have passed all subjects."
                : "You have failed in one or more subjects."}

            </Typography>

          </CardContent>

        </Card>

        {/* =====================================
            GRADING SYSTEM
        ====================================== */}

        <Card className="grading-card">

          <CardContent className="grading-content">

            <Typography
              variant="h6"
              className="grading-title"
            >
              Grading System
            </Typography>

            <Grid container spacing={2}>

              {/* A+ */}

              <Grid item xs={12} sm={6} md={3}>

                <Box className="grading-box grade-green">

                  <strong>A+</strong>

                  <span>
                    90 – 100%
                  </span>

                </Box>

              </Grid>

              {/* A */}

              <Grid item xs={12} sm={6} md={3}>

                <Box className="grading-box grade-green">

                  <strong>A</strong>

                  <span>
                    80 – 89%
                  </span>

                </Box>

              </Grid>

              {/* B */}

              <Grid item xs={12} sm={6} md={3}>

                <Box className="grading-box grade-orange">

                  <strong>B</strong>

                  <span>
                    70 – 79%
                  </span>

                </Box>

              </Grid>

              {/* C */}

              <Grid item xs={12} sm={6} md={3}>

                <Box className="grading-box grade-yellow">

                  <strong>C</strong>

                  <span>
                    60 – 69%
                  </span>

                </Box>

              </Grid>

              {/* D */}

              <Grid item xs={12} sm={6} md={3}>

                <Box className="grading-box grade-yellow">

                  <strong>D</strong>

                  <span>
                    40 – 59%
                  </span>

                </Box>

              </Grid>

              {/* F */}

              <Grid item xs={12} sm={6} md={3}>

                <Box className="grading-box grade-red">

                  <strong>F</strong>

                  <span>
                    Below 40%
                  </span>

                </Box>

              </Grid>

            </Grid>

          </CardContent>

        </Card>

      </Container>

    </Box>
  );
}

export default App;