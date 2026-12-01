import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { API_URL } from '../config';
import AppForm from './AppForm';
import './AppModal.css';

// Pop-up dialog that shows the full details for one app, and lets the user edit or delete it
function AppModal({ app, onClose, onSaved, onDeleted }) {
  const [view, setView] = useState('details');
  const [message, setMessage] = useState({ text: '', status: '' });
  const [deleting, setDeleting] = useState(false);

  // Close with the Escape key and stop the page behind from scrolling
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const showView = (newView) => {
    setMessage({ text: '', status: '' });
    setView(newView);
  };

  const handleSaved = (updatedApp) => {
    onSaved(updatedApp);
    setView('details');
    setMessage({ text: 'Your changes were saved.', status: 'good' });
  };

  const handleDelete = async () => {
    setDeleting(true);
    setMessage({ text: '', status: '' });
    try {
      const response = await fetch(`${API_URL}/api/apps/${app._id}`, { method: 'DELETE' });
      const data = await response.json();

      if (response.ok && data.success) {
        toast.success(`${app.name} was deleted.`);
        onDeleted(app);
        return;
      }
      setMessage({ text: data.message || 'Sorry, the app could not be deleted.', status: 'bad' });
    } catch (error) {
      setMessage({ text: 'Sorry, the server could not be reached. Please try again.', status: 'bad' });
    }
    setDeleting(false);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className={`app-modal ${app.color} ${view === 'edit' ? 'editing' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="app-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" type="button" aria-label="Close details" onClick={onClose}>&times;</button>

        {view === 'edit' ? (
          <div className="modal-edit">
            <p id="app-modal-title" className="modal-edit-label">Editing app</p>
            <AppForm app={app} onSaved={handleSaved} onCancel={() => showView('details')} />
          </div>
        ) : (
          <>
            <div className="modal-banner">
              <div className="modal-icon">
                <img src={`${API_URL}/${app.img_name}`} alt={`${app.name} icon`} />
              </div>
            </div>

            <div className="modal-body">
              <div className="modal-tags">
                <p className="modal-category">{app.category}</p>
                <p className={app.price === 'PAID' ? 'modal-price paid' : 'modal-price'}>{app.price === 'PAID' ? 'Paid' : 'Free'}</p>
              </div>
              <h3 id="app-modal-title">{app.name}</h3>
              <p className="modal-text">{app.description}</p>

              {message.text && <p className={`modal-message ${message.status}`} role="status">{message.text}</p>}

              {view === 'delete' ? (
                <div className="modal-confirm">
                  <h4>Delete {app.name}?</h4>
                  <p>This removes it from the list for everyone. You can&rsquo;t undo this.</p>
                  <div className="modal-actions">
                    <button className="button button-red" type="button" onClick={handleDelete} disabled={deleting}>
                      {deleting ? 'Deleting...' : 'Yes, Delete It'}
                    </button>
                    <button className="button button-outline" type="button" onClick={() => showView('details')} disabled={deleting}>Keep It</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="modal-tip">
                    <p>&#128161; <strong>Student tip:</strong> {app.price === 'PAID'
                      ? 'Look for a student discount or free trial before you pay, and cancel if you stop using it.'
                      : 'It costs nothing to try, so give it a week and see if it fits how you manage money.'}</p>
                  </div>

                  <div className="modal-actions">
                    {app.website && (
                      <a className="button button-dark" href={app.website} target="_blank" rel="noreferrer">Visit Website &rarr;</a>
                    )}
                    <button className="button button-outline" type="button" onClick={onClose}>Back to Apps</button>
                  </div>

                  <div className="modal-manage">
                    <p>Manage this app</p>
                    <div className="modal-manage-buttons">
                      <button className="manage-button edit" type="button" onClick={() => showView('edit')}>&#9998; Edit</button>
                      <button className="manage-button delete" type="button" onClick={() => showView('delete')}>&#128465; Delete</button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AppModal;
