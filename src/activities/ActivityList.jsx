import { useAuth } from "../auth/AuthContext";
import { deleteActivity } from "../api/activities";
import { useState } from "react";

export default function ActivityList({ activities, syncActivities }) {
  const { token } = useAuth();
  const [error, setError] = useState(null);

  const handleDelete = async (id) => {
    setError(null);
    try {
      await deleteActivity(token, id);
      await syncActivities();
    } catch (error) {
      setError(error.message);
    }
  };
  
  return (
    <>
      <ul>
        {activities.map((activity) => (
          <>
            <li key={activity.id}>
              {activity.name}
              
              {token && <button onClick={() => handleDelete(activity.id)}>Delete</button>}
            </li>
          </>
        ))};
      </ul>

      {error && <p role="alert">{error}</p>}
    </>
  );
}
