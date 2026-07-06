import { Eye, Calendar, Play } from 'lucide-react';
import type { Video } from '../types';

interface Props {
  video: Video;
  onClick?: () => void;
}

export default function VideoCard({ video, onClick }: Props) {
  return (
    <div className="card hover-red" style={{ cursor: 'pointer' }} onClick={onClick}>
      {/* Thumbnail */}
      <div style={{ position: 'relative', aspectRatio: '16/9', background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{
          width: '40px', height: '40px', background: 'var(--red)',
          borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Play size={16} color="#fff" style={{ marginLeft: '2px' }} />
        </div>
        <span style={{
          position: 'absolute', bottom: '8px', right: '8px',
          background: 'rgba(0,0,0,0.8)', color: 'var(--text2)',
          fontSize: '11px', padding: '2px 7px', borderRadius: '4px',
        }}>{video.duration}</span>
        <span className="tag tag-red" style={{ position: 'absolute', top: '8px', left: '8px' }}>{video.category}</span>
      </div>

      {/* Info */}
      <div style={{ padding: '14px' }}>
        <p style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text)', lineHeight: '1.45', marginBottom: '10px' }}>{video.title}</p>
        <div style={{ display: 'flex', gap: '14px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text3)' }}>
            <Eye size={12} />{video.views.toLocaleString()} vues
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text3)' }}>
            <Calendar size={12} />{video.date}
          </span>
        </div>
      </div>
    </div>
  );
}
