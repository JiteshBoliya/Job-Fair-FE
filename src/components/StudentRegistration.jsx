import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload } from 'lucide-react';
import './StudentRegistration.css';
import { registerStudent } from '../services/studentService';

const StudentRegistration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    enrollmentNo: '',
    fullName: '',
    email: '',
    course: '',
    collegeName: '',
    universityName: '',
    contactNumber: '',
    interestedTechnologies: [],
    resume: null
  });

  const [technologyInput, setTechnologyInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTechnologyAdd = () => {
    if (technologyInput.trim() && !formData.interestedTechnologies.includes(technologyInput.trim())) {
      setFormData(prev => ({
        ...prev,
        interestedTechnologies: [...prev.interestedTechnologies, technologyInput.trim()]
      }));
      setTechnologyInput('');
    }
  };

  const handleTechnologyRemove = (tech) => {
    setFormData(prev => ({
      ...prev,
      interestedTechnologies: prev.interestedTechnologies.filter(t => t !== tech)
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Rename file according to RollNo_Name.pdf format
      const rollNo = formData.enrollmentNo || 'ROLLNO';
      const name = formData.fullName.replace(/\s+/g, '_') || 'NAME';
      const newFileName = `${rollNo}_${name}.pdf`;
      
      // Create a new file with the renamed name
      const renamedFile = new File([file], newFileName, { type: file.type });
      
      setFormData(prev => ({
        ...prev,
        resume: renamedFile
      }));
    }
  };

  const handleSubmit = async (e) => {
     e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();

      data.append("enrollmentNo", formData.enrollmentNo);
      data.append("fullName", formData.fullName);
      data.append("email", formData.email);
      data.append("course", formData.course);
      data.append("collegeName", formData.collegeName);
      data.append("universityName", formData.universityName);
      data.append("contactNumber", formData.contactNumber);

      // Important: stringify array
      data.append(
        "interestedTechnologies",
        JSON.stringify(formData.interestedTechnologies)
      );

      data.append("resume", formData.resume);

      const res = await registerStudent(data);

      // Show success popup
      setShowSuccessPopup(true);

      // Reset form
      setFormData({
        enrollmentNo: "",
        fullName: "",
        email: "",
        course: "",
        collegeName: "",
        universityName: "",
        contactNumber: "",
        interestedTechnologies: [],
        resume: null,
      });
    } catch (error) {
      alert(error.message || "Error occurred");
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
          <h1 className="form-title">Student Registration</h1>
          <p className="form-subtitle">Register for the NextGen Job Fair</p>

          <form onSubmit={handleSubmit} className="registration-form">
            <div className="form-group">
              <label htmlFor="enrollmentNo">Enrollment No *</label>
              <input
                type="text"
                id="enrollmentNo"
                name="enrollmentNo"
                value={formData.enrollmentNo}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="fullName">FULL NAME (As per Academic Record) *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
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
              <label htmlFor="course">Course *</label>
              <input
                type="text"
                id="course"
                name="course"
                value={formData.course}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="collegeName">College Name *</label>
              <input
                type="text"
                id="collegeName"
                name="collegeName"
                value={formData.collegeName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="universityName">University Name *</label>
              <input
                type="text"
                id="universityName"
                name="universityName"
                value={formData.universityName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contactNumber">Contact Number (Whatsapp) *</label>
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
              <label>INTERESTED TECHNOLOGIES (Minimum 2) *</label>
              <div className="technology-input-group">
                <input
                  type="text"
                  name="technologyInput"
                  value={technologyInput}
                  onChange={(e) => setTechnologyInput(e.target.value)}
                  placeholder="Enter technology"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleTechnologyAdd())}
                />
                <button type="button" onClick={handleTechnologyAdd} className="add-tech-btn">
                  Add
                </button>
              </div>
              <div className="technology-tags">
                {formData.interestedTechnologies.map((tech, index) => (
                  <span key={index} className="tech-tag">
                    {tech}
                    <button type="button" onClick={() => handleTechnologyRemove(tech)}>×</button>
                  </span>
                ))}
              </div>
              {formData.interestedTechnologies.length < 2 && (
                <p className="error-text">Please add at least 2 technologies</p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="resume">Resume (PDF only) *</label>
              <div className="file-upload">
                <input
                  type="file"
                  id="resume" 
                  name="resume"
                  accept=".pdf"
                  onChange={handleFileChange}
                  required
                  style={{ display: 'none' }}
                />
                <label htmlFor="resume" className="file-upload-label">
                  <Upload size={20} />
                  {formData.resume ? formData.resume.name : 'Choose Resume File'}
                </label>
              </div>
              <p className="file-note">File will be renamed to: {formData.enrollmentNo || 'ROLLNO'}_{formData.fullName.replace(/\s+/g, '_') || 'NAME'}.pdf</p>
            </div>

            <button 
              type="submit" 
              className="submit-btn"
              disabled={formData.interestedTechnologies.length < 2 || loading}
            >
              {loading ? 'Submitting...' : 'Submit Registration'}
            </button>
          </form>
        </div>

        {showSuccessPopup && (
          <div className="success-popup-overlay">
            <div className="success-popup">
              <h2>Registration Successful!</h2>
              <p>Your registration has been submitted successfully.</p>
              <button 
                onClick={() => navigate('/')} 
                className="popup-btn"
              >
                Go to Home
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentRegistration;