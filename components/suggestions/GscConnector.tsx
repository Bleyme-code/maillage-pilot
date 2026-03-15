'use client';

import { useState, useEffect } from 'react';
import { Search, CheckCircle, ExternalLink, Loader2 } from 'lucide-react';

interface GscConnectorProps {
  projectId: string;
  onConnected: (siteUrl: string) => void;
}

export default function GscConnector({ projectId, onConnected }: GscConnectorProps) {
  const [connected, setConnected] = useState(false);
  const [siteUrl, setSiteUrl] = useState<string | null>(null);
  const [sites, setSites] = useState<{ siteUrl: string; permissionLevel: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSiteSelector, setShowSiteSelector] = useState(false);

  useEffect(() => {
    checkStatus();
  }, [projectId]);

  async function checkStatus() {
    setLoading(true);
    const res = await fetch(`/api/gsc/status?projectId=${projectId}`);
    const data = await res.json();
    setConnected(data.connected);
    setSiteUrl(data.site_url);
    if (data.connected && data.site_url) {
      onConnected(data.site_url);
    }
    if (data.connected && !data.site_url) {
      loadSites();
    }
    setLoading(false);
  }

  async function handleConnect() {
    const res = await fetch(`/api/gsc/auth?projectId=${projectId}`);
    const data = await res.json();
    window.location.href = data.url;
  }

  async function loadSites() {
    const res = await fetch(`/api/gsc/sites?projectId=${projectId}`);
    const data = await res.json();
    if (data.sites) {
      setSites(data.sites);
      setShowSiteSelector(true);
    }
  }

  async function selectSite(url: string) {
    await fetch('/api/gsc/sites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId, siteUrl: url }),
    });
    setSiteUrl(url);
    setShowSiteSelector(false);
    onConnected(url);
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
        <span className="text-sm text-gray-500">Verification de la connexion GSC...</span>
      </div>
    );
  }

  if (connected && siteUrl) {
    return (
      <div className="bg-green-50 rounded-xl border border-green-200 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <div>
            <p className="text-sm font-medium text-green-800">Google Search Console connectee</p>
            <p className="text-xs text-green-600">{siteUrl}</p>
          </div>
        </div>
        <button
          onClick={() => { setShowSiteSelector(true); loadSites(); }}
          className="text-xs text-green-700 hover:underline"
        >
          Changer de site
        </button>
      </div>
    );
  }

  if (connected && showSiteSelector) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <p className="text-sm font-medium text-gray-800 mb-3">Selectionnez le site a analyser :</p>
        <div className="space-y-2">
          {sites.map((site) => (
            <button
              key={site.siteUrl}
              onClick={() => selectSite(site.siteUrl)}
              className="w-full text-left px-3 py-2 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition-colors text-sm"
            >
              {site.siteUrl}
              <span className="text-xs text-gray-400 ml-2">({site.permissionLevel})</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-amber-50 rounded-xl border border-amber-200 p-5">
      <div className="flex items-start gap-3">
        <Search className="w-5 h-5 text-amber-600 mt-0.5" />
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-amber-900 mb-1">Connexion Google Search Console requise</h3>
          <p className="text-xs text-amber-700 mb-3">
            Connectez votre GSC pour que l&apos;IA puisse analyser vos pages existantes (clics, impressions, positions, requetes)
            et vous proposer les meilleurs liens pour votre brouillon.
          </p>
          <button
            onClick={handleConnect}
            className="flex items-center gap-2 bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Connecter Google Search Console
          </button>
        </div>
      </div>
    </div>
  );
}
