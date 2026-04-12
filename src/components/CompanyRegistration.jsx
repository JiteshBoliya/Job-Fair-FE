import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { registerCompany } from '../services/companyService';
import './CompanyRegistration.css';

const CompanyRegistration = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    contactPerson: '',
    contactNumber: '',
    sector: '',
    jobs: []
  });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const [currentJob, setCurrentJob] = useState({
    jobTitle: '',
    vacancies: '',
    minSalary: '',
    jobLocation: '',
    eligibilityCriteria: '',
    qualification: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleJobInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentJob(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addJob = () => {
    if (currentJob.jobTitle && currentJob.vacancies && currentJob.minSalary && currentJob.jobLocation && currentJob.eligibilityCriteria && currentJob.qualification) {
      setFormData(prev => ({
        ...prev,
        jobs: [...prev.jobs, { ...currentJob, id: Date.now() }]
      }));
      setCurrentJob({
        jobTitle: '',
        vacancies: '',
        minSalary: '',
        jobLocation: '',
        eligibilityCriteria: '',
        qualification: ''
      });
    } else {
      alert('Please fill all job fields');
    }
  };

  const removeJob = (jobId) => {
    setFormData(prev => ({
      ...prev,
      jobs: prev.jobs.filter(job => job.id !== jobId)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.jobs.length === 0) {
      alert('Please add at least one job posting');
      return;
    }

    const payload = {
      companyName: formData.companyName,
      email: formData.email,
      contactPerson: formData.contactPerson,
      contactNumber: formData.contactNumber,
      sector: formData.sector,
      jobs: formData.jobs.map(({ id, ...job }) => ({ ...job }))
    };

    try {
      setLoading(true);
      setSuccessMessage('');
      await registerCompany(payload);
      setSuccessMessage('Company registration submitted successfully!');
      setFormData({
        companyName: '',
        email: '',
        contactPerson: '',
        contactNumber: '',
        sector: '',
        jobs: []
      });
      setCurrentJob({
        jobTitle: '',
        vacancies: '',
        minSalary: '',
        jobLocation: '',
        eligibilityCriteria: '',
        qualification: ''
      });
    } catch (error) {
      alert(error.message || 'Error occurred while submitting registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registration-page">
      <div className="container">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="registration-form-container">
          <h1 className="form-title">Company Registration</h1>
          <p className="form-subtitle">Register your company for the BMU Job Fair</p>

          <form onSubmit={handleSubmit} className="registration-form">
            <div className="form-group">
              <label htmlFor="companyName">Company/ Organisation Name *</label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contactPerson">Name of Contact Person *</label>
              <input
                type="text"
                id="contactPerson"
                name="contactPerson"
                value={formData.contactPerson}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contactNumber">Contact No. (Whatsapp) *</label>
              <input
                type="tel"
                id="contactNumber"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="sector">Sector in Which your organisation is *</label>
              <select
                id="sector"
                name="sector"
                value={formData.sector}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Sector</option>
                <option value="Textile">Textile</option>
                <option value="Diamond">Diamond</option>
                <option value="Hospitality">Hospitality</option>
                <option value="Health Care">Health Care</option>
                <option value="IT">IT</option>
                <option value="Finance">Finance</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Education">Education</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="jobs-section">
              <h3 className="section-title">Job Postings</h3>
              <p className="section-subtitle">Add job positions for the fair</p>

              <div className="job-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="jobTitle">Job titles/designation for your open Position *</label>
                    <input
                      type="text"
                      id="jobTitle"
                      name="jobTitle"
                      value={currentJob.jobTitle}
                      onChange={handleJobInputChange}
                      placeholder="e.g. Software Engineer"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="vacancies">Total No. of Vacancies *</label>
                    <input
                      type="number"
                      id="vacancies"
                      name="vacancies"
                      value={currentJob.vacancies}
                      onChange={handleJobInputChange}
                      min="1"
                      placeholder="e.g. 5"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="minSalary">Minimum monthly salary offered (CTC) *</label>
                    <input
                      type="text"
                      id="minSalary"
                      name="minSalary"
                      value={currentJob.minSalary}
                      onChange={handleJobInputChange}
                      placeholder="e.g. ₹25,000"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="jobLocation">Job location offered *</label>
                    <input
                      type="text"
                      id="jobLocation"
                      name="jobLocation"
                      value={currentJob.jobLocation}
                      onChange={handleJobInputChange}
                      placeholder="e.g. Mumbai, Remote"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="eligibilityCriteria">Eligibility criteria for the job profiles *</label>
                  <textarea
                    id="eligibilityCriteria"
                    name="eligibilityCriteria"
                    value={currentJob.eligibilityCriteria}
                    onChange={handleJobInputChange}
                    rows="3"
                    placeholder="e.g. 0-2 years experience, good communication skills"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="qualification">Qualification required *</label>
                  <input
                    type="text"
                    id="qualification"
                    name="qualification"
                    value={currentJob.qualification}
                    onChange={handleJobInputChange}
                    placeholder="e.g. B.Tech in Computer Science"
                  />
                </div>

                <button type="button" onClick={addJob} className="add-job-btn">
                  <Plus size={20} />
                  Add Job Posting
                </button>
              </div>

              <div className="jobs-list">
                {formData.jobs.map((job, index) => (
                  <div key={job.id} className="job-item">
                    <div className="job-header">
                      <h4>{job.jobTitle}</h4>
                      <button type="button" onClick={() => removeJob(job.id)} className="remove-job-btn">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="job-details">
                      <p><strong>Vacancies:</strong> {job.vacancies}</p>
                      <p><strong>Salary:</strong> {job.minSalary}</p>
                      <p><strong>Location:</strong> {job.jobLocation}</p>
                      <p><strong>Qualification:</strong> {job.qualification}</p>
                      <p><strong>Eligibility:</strong> {job.eligibilityCriteria}</p>
                    </div>
                  </div>
                ))}
              </div>

              {formData.jobs.length === 0 && (
                <p className="no-jobs-message">No job postings added yet. Add at least one job to proceed.</p>
              )}

              {successMessage && (
                <p className="success-message">{successMessage}</p>
              )}
            </div>

            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading || formData.jobs.length === 0}
            >
              {loading ? 'Submitting...' : 'Submit Registration'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CompanyRegistration;