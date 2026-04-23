import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>DevOps/DevSecOps Engineer</h4>
                <h5>1 Finance</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Architecting cloud-native infrastructure on AWS with Kubernetes
              and Docker. Implementing DevSecOps practices, cloud security
              (IAM, KMS, WAF, GuardDuty), and observability with ELK Stack
              and CloudWatch. AWS Certified Solutions Architect — Associate.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>DevOps Engineer</h4>
                <h5>Atrina Technologies</h5>
              </div>
              <h3>2024–25</h3>
            </div>
            <p>
              Feb 2024 – Aug 2025 · 1 yr 7 mos. Streamlined CI/CD pipelines
              and deployment workflows using Jenkins, Git, and Ansible.
              Enhanced system observability and monitoring. Implemented
              robust cloud security practices and compliance standards.
              Awarded "Star of the Month" for outstanding performance.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>DevOps Engineer</h4>
                <h5>Revmax Telecom</h5>
              </div>
              <h3>2022–24</h3>
            </div>
            <p>
              Nov 2022 – Jan 2024 · 1 yr 3 mos. Built and managed CI/CD
              pipelines, containerized applications with Docker, and
              maintained cloud infrastructure. Contributed to performance
              optimization and system reliability for telecom projects.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
