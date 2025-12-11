"use client";

import React, { useState } from "react";
import { Button, Card, CardContent, TextField, MenuItem } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs, { Dayjs } from "dayjs";

const Calculator: React.FC = () => {
  const [dob, setDob] = useState<Dayjs | null>(null);
  const [asOn, setAsOn] = useState<Dayjs | null>(null);
  const [gender, setGender] = useState<string>("");
  const [exam, setExam] = useState<string>("");
  const [ageResult, setAgeResult] = useState<null | { years: number; months: number; days: number }>(null);
  const [eligibility, setEligibility] = useState<null | boolean>(null);

  const allowedAge = { min: 16.5, max: 19.5 };

  const calculateAge = (dobDate: Date, asOnDate: Date) => {
    const dobObj = new Date(dobDate);
    const asOnObj = new Date(asOnDate);

    let years = asOnObj.getFullYear() - dobObj.getFullYear();
    let months = asOnObj.getMonth() - dobObj.getMonth();
    let days = asOnObj.getDate() - dobObj.getDate();

    if (days < 0) {
      months--;
      days += new Date(asOnObj.getFullYear(), asOnObj.getMonth(), 0).getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    return { years, months, days };
  };

  const checkEligibility = () => {
    if (!dob || !asOn || !gender || !exam) return;

    const age = calculateAge(dob.toDate(), asOn.toDate());
    setAgeResult(age);

    const exactAge = age.years + age.months / 12 + age.days / 365;
    setEligibility(exactAge >= allowedAge.min && exactAge <= allowedAge.max);
  };

  const clearAll = () => {
    setDob(null);
    setAsOn(null);
    setGender("");
    setExam("");
    setAgeResult(null);
    setEligibility(null);
  };

  const allFieldsFilled = Boolean(dob && asOn && gender && exam); // show Clear only when ALL filled

  return (
    <div className="w-full flex justify-center p-6">
      <Card className="w-full max-w-5xl shadow-lg border rounded-xl">
        <CardContent>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-4">
              <DatePicker
                label="Date of Birth"
                value={dob}
                onChange={(newValue) => setDob(newValue)}
                slotProps={{ textField: { fullWidth: true } }}
              />

              <DatePicker
                label="Age as on"
                value={asOn}
                onChange={(newValue) => setAsOn(newValue)}
                slotProps={{ textField: { fullWidth: true } }}
              />

              <TextField select label="Gender" value={gender} onChange={(e) => setGender(e.target.value)} fullWidth>
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </TextField>

              <TextField select label="Select Exam" value={exam} onChange={(e) => setExam(e.target.value)} fullWidth>
                <MenuItem value="NDA">NDA</MenuItem>
                <MenuItem value="CDS">CDS</MenuItem>
              </TextField>
            </div>
          </LocalizationProvider>

          <div className="flex gap-4 mb-6">
            <Button variant="contained" color="success" onClick={checkEligibility}>
              Check Eligibility
            </Button>

            {allFieldsFilled && (
              <Button variant="outlined" color="inherit" onClick={clearAll}>
                Clear All
              </Button>
            )}
          </div>

          {ageResult && eligibility !== null && (
            <div
              className={`p-5 rounded-xl mt-4 border ${eligibility ? "bg-green-100 border-green-400" : "bg-red-100 border-red-400"}`}
            >
              <h2 className="text-xl font-semibold mb-2">
                {eligibility ? "You are eligible for NDA 1 & NDA 2 2025!" : "You are currently not eligible for NDA 1 & NDA 2 2025!"}
              </h2>

              <p className="text-sm mb-1">Your age: {ageResult.years} years, {ageResult.months} months, {ageResult.days} days</p>
              <p className="text-sm mb-3">Allowed age range (NDA): 16.5 – 19.5 years</p>

              {eligibility && (
                <div className="flex gap-4 mt-3">
                  <Button variant="contained" color="primary">View Courses</Button>
                  <Button variant="outlined" color="primary">View Mock Tests</Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Calculator;
