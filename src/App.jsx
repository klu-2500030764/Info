import './App.css'
import avatar from './assets/avatar.svg'

function App() {
  return (
    <div className="resume-page">
      <div className="resume-card">
        <header className="resume-top">
          <div className="resume-heading">
            <h1>SATWIK</h1>
            <div className="contact-block">
              <p>
                <strong>Phone:</strong> +91 7864130836
              </p>
              <p>
                <strong>Email:</strong> satwik123@gmail.com
              </p>
              <p>
                <strong>Address:</strong> Vijayawada, AndhraPradesh, India
              </p>
            </div>
          </div>

          <div className="photo-box">
            <img src={avatar} alt="SATWIK" className="photo-img" />
          </div>
        </header>

        <section className="resume-section">
          <div className="section-title">About Me</div>
          <p>
            A hardworking individual looking for a challenging position where I can
            showcase my skills and contribute to the growth of the organization. I
            would like to enhance my technical and soft skills by taking up
            challenging assignments and expanding my knowledge.
          </p>
        </section>

        <section className="resume-section gray-section">
          <div className="section-title">Personal Information</div>
          <div className="info-grid">
            <span>Date of Birth</span>
            <span>23-10-2009</span>
            <span>ID or Passport</span>
            <span>xxx-xxxxxxx-x</span>
            <span>Civil Status</span>
            <span>Married</span>
            <span>Nationality</span>
            <span>Indian</span>
            <span>Religion</span>
            <span>Hindhu</span>
          </div>
        </section>

        <section className="resume-section">
          <div className="section-title">Education</div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Institute</th>
                  <th>Marks/Grade</th>
                  <th>Passing year</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>SSC</td>
                  <td>VBS</td>
                  <td>90%</td>
                  <td>2023</td>
                </tr>
                <tr>
                  <td>Intermediate</td>
                  <td>Narayana</td>
                  <td>95%</td>
                  <td>2025</td>
                </tr>
                <tr>
                  <td>B-Tech</td>
                  <td>KLU</td>
                  <td>93.8%</td>
                  <td>2029</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="resume-section grid-row">
          <div>
            <div className="section-title">Skills</div>
            <ul className="simple-list">
              <li>Problem Solving</li>
              <li>Hard worker</li>
              <li>Communication Skill</li>
              <li>Verbal and Written Skill</li>
              <li>Leadership</li>
            </ul>
          </div>

          <div>
            <div className="section-title">Languages</div>
            <ul className="simple-list">
              <li>Hindi</li>
              <li>English</li>
              <li>Telugu</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
