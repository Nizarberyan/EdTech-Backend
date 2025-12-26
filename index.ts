import express from "express";
import userRoutes from "./src/routes/user.routes";
import authRoutes from "./src/routes/auth.routes";
import studentRoutes from "./src/routes/student.routes";
import classRoutes from "./src/routes/class.routes";
import subjectRoutes from "./src/routes/subject.routes";
import sessionRoutes from "./src/routes/session.routes";
import attendanceRoutes from "./src/routes/attendance.routes";
import reportRoutes from "./src/routes/report.routes";
import cors from "cors";
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/reports", reportRoutes);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
