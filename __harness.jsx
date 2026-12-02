import './src/index.css';
import './src/App.css';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import axios from 'axios';
import { jsPDF } from 'jspdf';
import AdmitCard from './src/components/AdmitCard';

const roll = 'SAMPLE0001';
const c = document.createElement('canvas'); c.width = 400; c.height = 500;
const g = c.getContext('2d'); g.fillStyle = '#dde6ee'; g.fillRect(0, 0, 400, 500);
g.fillStyle = '#7d8b99'; g.beginPath(); g.arc(200, 180, 90, 0, 7); g.fill(); g.beginPath(); g.arc(200, 460, 170, Math.PI, 0); g.fill();
g.fillStyle = '#000'; g.font = '36px sans-serif'; g.textAlign = 'center'; g.fillText('SAMPLE', 200, 480);
localStorage.setItem(`profileImage_${roll}`, c.toDataURL());
const subjects = [['Major CP-5', 'ECO'], ['Major CP-6', 'ECO'], ['Major CP-7', 'ECO'], ['Minor P-3', 'SANS'], ['MDC-3', 'INTERNET & ETHICAL PRACTICES'], ['VAC-2', 'UNDERSTANDING INDIA']]
  .map(([l, s]) => ({ field: l, paper: l, subjectName: s }));
axios.defaults.adapter = async (config) => ({ status: 200, statusText: 'OK', headers: {}, config, data: {
  autonomousRollNo: roll, rollNo: 'BA25-000', name: 'SAMPLE STUDENT', Department: 'ECONOMICS', Stream: 'ARTS', batch: '2025',
  ABC_ID: null, semesterKey: '3rdsem2025', semesterLabel: '3rd Semester (2025 Batch)', subjects, availableSemesters: [] } });
jsPDF.API.addImage = function (data) { window.__img = data; return this; };
jsPDF.API.save = function () { fetch('http://localhost:5198', { method: 'POST', body: window.__img }).then(() => { window.__saved = true; }); return this; };
createRoot(document.getElementById('root')).render(<BrowserRouter><AdmitCard user={{ autonomousRollNo: roll, studentType: 'UG2025' }} /></BrowserRouter>);
