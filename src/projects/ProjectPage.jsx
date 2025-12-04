// src/projects/ProjectPage.jsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { projectAPI } from './projectAPI';
import ProjectDetail from './ProjectDetail';

function ProjectPage() {
  const [loading, setLoading] = useState(false);
  const [project, setProject] = useState(null);
  const [error, setError] = useState(undefined);

  const params = useParams();
  const id = Number(params.id);

  useEffect(() => {
    async function loadProject() {
      setLoading(true);
      try {
        const data = await projectAPI.find(id);
        setProject(data);
        setError(undefined);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }

    loadProject();
  }, [id]);

  return (
    <div>
      <h1>Project Detail</h1>

      {loading && (
        <div className="center-page">
          <span className="spinner primary"></span>
          <p>Loading...</p>
        </div>
      )}

      <div className="row">
        {error && (
          <div className="card large error">
            <section>
              <p>
                <span className="icon-alert inverse "></span> {error}
              </p>
            </section>
          </div>
        )}
      </div>

      {project && <ProjectDetail project={project} />}
    </div>
  );
}

export default ProjectPage;