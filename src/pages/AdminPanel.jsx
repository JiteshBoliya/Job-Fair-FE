import React, { useEffect, useState } from 'react';
import { fetchCompanies, fetchCompanyById } from '../services/companyService';
import { fetchStudents, fetchStudentById } from '../services/studentService';
import './AdminPanel.css';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('students');
  const [students, setStudents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStudents();
    loadCompanies();
  }, []);

  const loadStudents = async () => {
    try {
      setError('');
      setLoading(true);
      const data = await fetchStudents();
      // Handle both array response and object with students property
      const studentsArray = Array.isArray(data) ? data : (data?.students || data?.data || []);
      setStudents(studentsArray);
    } catch (err) {
      setError(err.message || 'Unable to load student list');
    } finally {
      setLoading(false);
    }
  };

  const loadCompanies = async () => {
    try {
      setError('');
      setLoading(true);
      const data = await fetchCompanies();
      // Handle both array response and object with companies property
      const companiesArray = Array.isArray(data) ? data : (data?.companies || data?.data || []);
      setCompanies(companiesArray);
    } catch (err) {
      setError(err.message || 'Unable to load company list');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectStudent = async (student) => {
    try {
      setError('');
      setLoading(true);
      const detail = await fetchStudentById(student._id || student.id);
      setSelectedStudent(detail || student);
      setSelectedCompany(null);
    } catch (err) {
      setError(err.message || 'Unable to load student details');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCompany = async (company) => {
    try {
      setError('');
      setLoading(true);
      const detail = await fetchCompanyById(company._id || company.id);
      setSelectedCompany(detail || company);
      setSelectedStudent(null);
    } catch (err) {
      setError(err.message || 'Unable to load company details');
    } finally {
      setLoading(false);
    }
  };

  const resumeUrl = selectedStudent && (
    selectedStudent.resumeUrl || selectedStudent.resume || selectedStudent.resumeLink || selectedStudent.resumePath
  );

  const resumeFileName = selectedStudent?.fullName
    ? `${selectedStudent.fullName.replace(/\s+/g, '_')}_resume.pdf`
    : 'resume.pdf';

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <div>
          <h1>Admin Panel</h1>
          <p>Review registered students and companies, preview resumes, and inspect details.</p>
        </div>
        <div className="admin-actions">
          <button className={`tab-button ${activeTab === 'students' ? 'active' : ''}`} onClick={() => setActiveTab('students')}>
            Students
          </button>
          <button className={`tab-button ${activeTab === 'companies' ? 'active' : ''}`} onClick={() => setActiveTab('companies')}>
            Companies
          </button>
          <button className="refresh-button" onClick={() => (activeTab === 'students' ? loadStudents() : loadCompanies())}>
            Refresh
          </button>
        </div>
      </div>

      {error && <div className="admin-error">{error}</div>}

      <div className="admin-content">
        <div className="admin-list-card">
          <div className="list-card-header">
            <h2 style={{ color: 'red' }}>{activeTab === 'students' ? 'Student List' : 'Company List'}</h2>
            <span>{activeTab === 'students' ? students.length : companies.length} items</span>
          </div>

          {loading && <div className="admin-loading">Loading...</div>}

          <div className="list-items">
            {activeTab === 'students' && students.length === 0 && !loading && (
              <div className="empty-state">No students registered yet.</div>
            )}

            {activeTab === 'companies' && companies.length === 0 && !loading && (
              <div className="empty-state">No companies registered yet.</div>
            )}

            {activeTab === 'students' && students.map((student) => (
              <button
                key={student._id || student.id || student.enrollmentNo}
                className={`list-item ${selectedStudent?.['_id'] === student._id || selectedStudent?.id === student.id ? 'selected' : ''}`}
                onClick={() => handleSelectStudent(student)}
              >
                <div>
                  <strong>{student.fullName || student.name || 'Unnamed Student'}</strong>
                  <span>{student.enrollmentNo || student.email}</span>
                </div>
                <span>{student.course || student.collegeName}</span>
              </button>
            ))}

            {activeTab === 'companies' && companies.map((company) => (
              <button
                key={company._id || company.id || company.companyName}
                className={`list-item ${selectedCompany?.['_id'] === company._id || selectedCompany?.id === company.id ? 'selected' : ''}`}
                onClick={() => handleSelectCompany(company)}
              >
                <div>
                  <strong>{company.companyName || company.name || 'Unnamed Company'}</strong>
                  <span>{company.email}</span>
                </div>
                <span>{company.sector || 'No sector'}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="admin-detail-card">
          {activeTab === 'students' ? (
            selectedStudent ? (
              <>
                <div className="detail-header">
                  <h2>{selectedStudent.fullName || selectedStudent.name}</h2>
                  <span>{selectedStudent.enrollmentNo || selectedStudent.email}</span>
                </div>
                <div className="detail-table-wrapper">
                  <table className="detail-table">
                    <tbody>
                      <tr>
                        <th>Course</th>
                        <td>{selectedStudent.course || 'N/A'}</td>
                      </tr>
                      <tr>
                        <th>College</th>
                        <td>{selectedStudent.collegeName || 'N/A'}</td>
                      </tr>
                      <tr>
                        <th>University</th>
                        <td>{selectedStudent.universityName || 'N/A'}</td>
                      </tr>
                      <tr>
                        <th>Contact Number</th>
                        <td>{selectedStudent.contactNumber || 'N/A'}</td>
                      </tr>
                      <tr>
                        <th>Interested Technologies</th>
                        <td>{selectedStudent.interestedTechnologies?.join(', ') || 'N/A'}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="resume-section">
                  <div className="resume-actions">
                    <h3>Resume Preview</h3>
                    {resumeUrl ? (
                      <a href={resumeUrl} target="_blank" rel="noreferrer" download={resumeFileName} className="download-link">
                        Download Resume
                      </a>
                    ) : (
                      <span className="no-resume">Resume not available</span>
                    )}
                  </div>
                  {resumeUrl ? (
                    <iframe src={resumeUrl} title="Resume Preview" className="resume-preview" />
                  ) : (
                    <div className="no-preview">No preview available</div>
                  )}
                </div>
              </>
            ) : (
              <div className="detail-empty">Select a student to view details.</div>
            )
          ) : selectedCompany ? (
            <>
              <div className="detail-header">
                <h2>{selectedCompany.companyName || selectedCompany.name}</h2>
                <span>{selectedCompany.sector || selectedCompany.email}</span>
              </div>
              <div className="detail-table-wrapper">
                <table className="detail-table">
                  <tbody>
                    <tr>
                      <th>Email</th>
                      <td>{selectedCompany.email || 'N/A'}</td>
                    </tr>
                    <tr>
                      <th>Contact Person</th>
                      <td>{selectedCompany.contactPerson || 'N/A'}</td>
                    </tr>
                    <tr>
                      <th>Contact Number</th>
                      <td>{selectedCompany.contactNumber || 'N/A'}</td>
                    </tr>
                    <tr>
                      <th>Sector</th>
                      <td>{selectedCompany.sector || 'N/A'}</td>
                    </tr>
                    <tr>
                      <th>Jobs Posted</th>
                      <td>{selectedCompany.jobs?.length > 0 ? selectedCompany.jobs.length : '0'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="detail-row full-width">
                <div>
                  <strong>Jobs Posted</strong>
                  {selectedCompany.jobs?.length > 0 ? (
                    <div className="job-list">
                      {selectedCompany.jobs.map((job, index) => (
                        <div key={index} className="job-card">
                          <p><strong>{job.jobTitle || job.designation}</strong></p>
                          <p>{job.jobLocation || 'Location not specified'}</p>
                          <p>{job.minSalary ? `Salary: ${job.minSalary}` : 'Salary not specified'}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>No jobs available</p>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="detail-empty">Select a company to view details.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
