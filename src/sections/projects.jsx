import FadeInSection from "../components/FadeInSection";
import "../styles/projects.css";

function Projects() {
  return (
    <FadeInSection>
      <section className="projects" id="projects">
        <span className="projects-subtitle">FEATURED WORK</span>

        <h2>
          Technology Built For
          <br />
          Modern Businesses
        </h2>

        <p className="projects-intro">
          Every solution we build is designed to solve real business problems
          through intelligent automation, modern software engineering, and
          exceptional user experiences.
        </p>

        <div className="project-grid">

          {/* ===================== FEATURED AI ===================== */}

          <article className="project-card featured">

            <div className="project-visual">

              <div className="ambient-glow"></div>

              <div className="glass-scene">

                <div className="scene-header">

                  <div className="scene-brand">

                    <div className="brand-core"></div>

                    <span>REDCREST AI</span>

                  </div>

                  <div className="scene-status">

                    <div className="status-light"></div>

                    Online

                  </div>

                </div>

                <div className="ai-network">

                  <span className="node n1"></span>
                  <span className="node n2"></span>
                  <span className="node n3"></span>
                  <span className="node n4"></span>
                  <span className="node n5"></span>
                  <span className="node n6"></span>
                  <span className="node n7"></span>

                  <span className="line l1"></span>
                  <span className="line l2"></span>
                  <span className="line l3"></span>
                  <span className="line l4"></span>
                  <span className="line l5"></span>
                  <span className="line l6"></span>

                </div>

                <div className="floating-panel left">

                  <small>Automation</small>

                  <strong>98%</strong>

                  <p>Workflow Success</p>

                </div>

                <div className="floating-panel right">

                  <small>AI Requests</small>

                  <strong>42.8K</strong>

                  <p>This Month</p>

                </div>

                <div className="floating-panel bottom">

                  <div className="mini-stat">

                    <span>Clients</span>

                    <strong>142</strong>

                  </div>

                  <div className="mini-divider"></div>

                  <div className="mini-stat">

                    <span>Growth</span>

                    <strong>+64%</strong>

                  </div>

                </div>

              </div>

            </div>

            <div className="project-content">

              <span>Artificial Intelligence</span>

              <h3>
                Intelligent Business
                <br />
                Automation
              </h3>

              <p>
                We build AI-powered systems that automate repetitive workflows,
                eliminate manual processes, and unlock faster decision making
                across your organization.
              </p>

              <div className="tag-row">

                <div className="tag">AI Agents</div>

                <div className="tag">Automation</div>

                <div className="tag">Machine Learning</div>

                <div className="tag">Integrations</div>

              </div>

            </div>

          </article>

          <div className="project-row">

            <article className="project-card">

              <div className="project-visual">

                <div className="analytics-window">

                  <div className="window-header">

                    <div className="window-title">
                      Business Analytics
                    </div>

                    <div className="window-pill">
                      LIVE
                    </div>

                  </div>

                  <div className="graph-area">

                    <div className="graph-grid"></div>

                    <div className="graph-line"></div>

                    <div className="graph-point p1"></div>
                    <div className="graph-point p2"></div>
                    <div className="graph-point p3"></div>
                    <div className="graph-point p4"></div>
                    <div className="graph-point p5"></div>
                    <div className="graph-point p6"></div>

                  </div>

                  <div className="stats-row">

                    <div className="stat-box">

                      <small>Revenue</small>

                      <strong>$284K</strong>

                    </div>

                    <div className="stat-box">

                      <small>Growth</small>

                      <strong>+38%</strong>

                    </div>

                    <div className="stat-box">

                      <small>Clients</small>

                      <strong>142</strong>

                    </div>

                  </div>

                </div>

              </div>

              <div className="project-content">

                <span>Software Development</span>

                <h3>Enterprise Applications</h3>

                <p>
                  Powerful custom software engineered for performance,
                  scalability, security, and long-term maintainability.
                </p>

                <div className="tag-row">

                  <div className="tag">React</div>
                  <div className="tag">Node.js</div>
                  <div className="tag">Cloud</div>
                  <div className="tag">API</div>

                </div>

              </div>

            </article>

            <article className="project-card">

              <div className="project-visual">

                <div className="browser">

                  <div className="browser-header">

                    <div className="browser-controls">

                      <span className="control red"></span>
                      <span className="control yellow"></span>
                      <span className="control green"></span>

                    </div>

                    <div className="browser-url">
                      www.redcrest.tech
                    </div>

                  </div>

                  <div className="browser-page">

                    <div className="page-hero">

                      <div className="page-glow"></div>

                      <h4>Modern Digital Experiences</h4>

                      <p>Fast • Responsive • Premium</p>

                    </div>

                    <div className="page-grid">

                      <div className="page-card tall"></div>
                      <div className="page-card"></div>
                      <div className="page-card"></div>
                      <div className="page-card wide"></div>

                    </div>

                  </div>

                </div>

              </div>

              <div className="project-content">

                <span>Web Development</span>

                <h3>Modern Websites</h3>

                <p>
                  High-performance websites and web applications designed with
                  clean interfaces, responsive layouts, accessibility, and SEO.
                </p>

                <div className="tag-row">

                  <div className="tag">React</div>
                  <div className="tag">UI / UX</div>
                  <div className="tag">SEO</div>
                  <div className="tag">Performance</div>

                </div>

              </div>

            </article>

          </div>

        </div>

      </section>
    </FadeInSection>
  );
}

export default Projects;