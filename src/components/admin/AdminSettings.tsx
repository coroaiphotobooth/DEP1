import React from 'react';
import { PhotoboothSettings } from '../../types';

interface AdminSettingsProps {
  localSettings: PhotoboothSettings;
  setLocalSettings: React.Dispatch<React.SetStateAction<PhotoboothSettings>>;
  gasUrl: string;
  setGasUrl: (url: string) => void;
  handleSaveSettings: () => void;
}

const AdminSettings: React.FC<AdminSettingsProps> = ({
  localSettings,
  setLocalSettings,
  gasUrl,
  setGasUrl,
  handleSaveSettings
}) => {
  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="glass-card p-6 md:p-10 flex flex-col gap-8 h-fit backdrop-blur-md bg-black/60 rounded-xl border border-white/10">
          <h3 className="font-heading text-xl text-purple-400 border-b border-white/5 pb-4 uppercase italic">Global Identity</h3>
          
          <div className="flex flex-col gap-3">
            <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Event Name</label>
            <input className="bg-black/50 border border-white/10 p-4 font-mono text-xs text-white focus:border-purple-500 outline-none transition-colors rounded-lg" value={localSettings.eventName} onChange={e => setLocalSettings({...localSettings, eventName: e.target.value})} />
          </div>

          <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Booth Mode</label>
                  <select className="bg-black border border-white/10 p-3 text-xs rounded" value={localSettings.boothMode} onChange={e => setLocalSettings({...localSettings, boothMode: e.target.value as any})}>
                      <option value="photo">Photo Only</option>
                      <option value="video">Photo + Video</option>
                  </select>
              </div>
              <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Video Res</label>
                  <select className="bg-black border border-white/10 p-3 text-xs rounded" value={localSettings.videoResolution} onChange={e => setLocalSettings({...localSettings, videoResolution: e.target.value as any})}>
                      <option value="480p">480p (Fast)</option>
                      <option value="720p">720p (HD)</option>
                  </select>
              </div>
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Prompt Mode</label>
            <select className="bg-black border border-white/10 p-3 text-xs text-white rounded outline-none focus:border-purple-500" value={localSettings.promptMode || 'wrapped'} onChange={e => setLocalSettings({...localSettings, promptMode: e.target.value as any})}>
              <option value="wrapped">Wrapped (Standard)</option>
              <option value="booth">Booth (Face Lock + Outfit Swap)</option>
              <option value="raw">Raw (Direct Prompt)</option>
            </select>
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Video Prompt</label>
            <textarea className="bg-black/50 border border-white/10 p-4 font-mono text-xs text-white h-24 rounded-lg" value={localSettings.videoPrompt} onChange={e => setLocalSettings({...localSettings, videoPrompt: e.target.value})} />
          </div>

          <button onClick={handleSaveSettings} className="w-full py-6 bg-green-800 hover:bg-green-700 text-white font-heading tracking-widest uppercase italic mt-6 rounded-lg shadow-xl">SAVE SETTINGS</button>
        </div>

        <div className="flex flex-col gap-8">
           <div className="glass-card p-6 md:p-10 border-white/10 h-fit backdrop-blur-md bg-black/60 rounded-xl">
              <h3 className="font-heading text-xl text-purple-400 border-b border-white/5 pb-4 uppercase italic">Apps Script URL</h3>
              <input className="w-full bg-black/50 border border-white/10 p-4 font-mono text-[10px] text-blue-300 mt-4 rounded-lg" value={gasUrl} onChange={e => setGasUrl(e.target.value)} placeholder="https://script.google.com/..." />
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
