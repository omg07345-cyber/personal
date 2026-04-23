import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I am a DevOps Engineer with over 3.5 years of experience specializing
          in designing, deploying, and managing secure, scalable, cloud-native
          infrastructure. Currently at 1 Finance, I architect and automate cloud
          solutions leveraging AWS, Kubernetes, Docker, Jenkins, and Helm. I am
          passionate about CI/CD automation, cloud security, and building highly
          available systems with robust observability using Prometheus, Grafana,
          and the ELK Stack.
        </p>
      </div>
    </div>
  );
};

export default About;
