import { useEffect, useState } from 'react';
import { ExternalLink, Loader2 } from 'lucide-react';
import { GlassmorphicCard } from './GlassmorphicCard';

interface BehanceProject {
  id: number;
  name: string;
  published_on: number;
  covers: {
    404?: string;
    original?: string;
  };
  url: string;
  fields: string[];
  stats: {
    appreciations: number;
    views: number;
  };
}

export function BehanceProjects() {
  const [projects, setProjects] = useState<BehanceProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBehanceProjects = async () => {
      try {
        // Get your API key from: https://www.behance.net/dev/register
        // This fetches ONLY projects from: behance.net/promodsubasinghe
        const apiKey = 'YOUR_BEHANCE_API_KEY';
        const username = 'promodsubasinghe'; // Your Behance username
        
        // Check if API key is configured
        if (apiKey === 'YOUR_BEHANCE_API_KEY') {
          throw new Error('Behance API key not configured');
        }
        
        const response = await fetch(
          `https://api.behance.net/v2/users/${username}/projects?api_key=${apiKey}&per_page=6`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch Behance projects');
        }

        const data = await response.json();
        setProjects(data.projects || []);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        // Demo placeholder data - Replace with API key to show YOUR real projects
        // Empty array - configure API key to see your real projects
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBehanceProjects();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
      </div>
    );
  }

  if (error && projects.length === 0) {
    return (
      <div className="text-center py-20">
        <div 
          className="inline-block backdrop-blur-2xl bg-amber-900/10 border border-amber-900/30 rounded-2xl px-8 py-6 mb-6 max-w-2xl"
          style={{ backdropFilter: 'blur(24px)' }}
        >
          <p className="text-neutral-300/80 mb-2">
            {error === 'Behance API key not configured' 
              ? '🔑 Configure your Behance API key to display your projects automatically'
              : 'Unable to load projects from Behance'}
          </p>
          <p className="text-neutral-400/60 text-sm">
            See BEHANCE_API_SETUP.md for instructions
          </p>
        </div>
        <a 
          href="https://www.behance.net/promodsubasinghe"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-800 text-white rounded-full hover:from-amber-500 hover:to-amber-700 transition-all shadow-xl shadow-amber-900/30"
        >
          View My Portfolio on Behance
          <ExternalLink size={18} />
        </a>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <a
          key={project.id}
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <GlassmorphicCard className="overflow-hidden h-full hover:scale-[1.02] transition-transform duration-300">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl mb-4 bg-gradient-to-br from-neutral-900 to-stone-900">
              <img
                src={project.covers?.['404'] || project.covers?.original}
                alt={project.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <h3 className="text-lg mb-2 group-hover:text-amber-400 transition-colors">
              {project.name}
            </h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {project.fields?.slice(0, 2).map((field, index) => (
                <span
                  key={index}
                  className="text-xs px-3 py-1 bg-amber-900/20 border border-amber-900/30 rounded-full text-amber-300/80"
                >
                  {field}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4 text-sm text-neutral-400/60">
              <span>❤️ {project.stats?.appreciations || 0}</span>
              <span>👁 {project.stats?.views || 0}</span>
            </div>
          </GlassmorphicCard>
        </a>
      ))}
    </div>
  );
}
