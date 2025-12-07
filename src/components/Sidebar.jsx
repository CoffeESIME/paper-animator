import React from 'react';
import { Download, Upload, Eye, EyeOff } from 'lucide-react';

const Sidebar = ({ settings, setSettings, onUpload, onBackgroundUpload, onExport, isExporting, showTrajectory, setShowTrajectory, pathType, setPathType }) => {
    const handleChange = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: parseFloat(value) }));
    };

    return (
        <div
            style={{ height: '100vh', overflowY: 'auto', overflow: 'auto', display: 'flex', flexDirection: 'column' }}
            className="w-1/2 h-full bg-[#1e1e1e]/95 backdrop-blur-md border-l border-white/10 p-8 flex flex-col gap-6 overflow-y-auto text-sm text-gray-300 font-sans shadow-xl z-10">
            <h2 className="text-2xl font-bold text-white tracking-tight mb-2">Animation Settings</h2>

            {/* File Operations */}
            <div className="grid grid-cols-2 gap-5">
                <label className="group flex items-center justify-center gap-2.5 cursor-pointer p-4 rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 hover:from-blue-600/30 hover:to-purple-600/30 transition-all duration-300 border border-blue-500/30 hover:border-blue-400/50 shadow-lg shadow-blue-900/20 hover:shadow-blue-800/30 hover:-translate-y-0.5" title="Upload Main Image">
                    <Upload size={20} className="group-hover:scale-110 transition-transform duration-300" />
                    <span className="font-semibold text-sm">Image</span>
                    <input type="file" className="hidden" accept="image/png,image/jpeg" onChange={onUpload} />
                </label>
                <label className="group flex items-center justify-center gap-2.5 cursor-pointer p-4 rounded-2xl bg-gradient-to-br from-violet-600/20 to-pink-600/20 hover:from-violet-600/30 hover:to-pink-600/30 transition-all duration-300 border border-violet-500/30 hover:border-violet-400/50 shadow-lg shadow-violet-900/20 hover:shadow-violet-800/30 hover:-translate-y-0.5" title="Upload Background Image">
                    <Upload size={20} className="group-hover:scale-110 transition-transform duration-300" />
                    <span className="font-semibold text-sm">Background</span>
                    <input type="file" className="hidden" accept="image/png,image/jpeg" onChange={onBackgroundUpload} />
                </label>
            </div>

            {/* Trajectory Controls */}
            <div className="flex flex-col gap-4 mt-2">
                <button
                    onClick={() => setShowTrajectory(!showTrajectory)}
                    className={`group flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 ${showTrajectory
                        ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-400/40 text-green-300 shadow-lg shadow-green-900/30 hover:shadow-green-800/40'
                        : 'bg-gradient-to-r from-gray-700/30 to-gray-600/30 border-gray-500/20 text-gray-300 shadow-lg shadow-black/20 hover:border-gray-400/30'
                        }`}
                >
                    <span className="font-semibold text-sm">Show Trajectory Path</span>
                    {showTrajectory ? <Eye size={20} className="group-hover:scale-110 transition-transform duration-300" /> : <EyeOff size={20} className="group-hover:scale-110 transition-transform duration-300" />}
                </button>

                <div className="flex bg-gradient-to-r from-gray-800/50 to-gray-700/50 p-2 rounded-2xl border border-gray-600/30 shadow-inner">
                    <button
                        onClick={() => setPathType('linear')}
                        className={`flex-1 py-3 text-sm font-semibold rounded-xl transition-all duration-300 ${pathType === 'linear'
                            ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-900/50 scale-105'
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        Linear
                    </button>
                    <button
                        onClick={() => setPathType('curved')}
                        className={`flex-1 py-3 text-sm font-semibold rounded-xl transition-all duration-300 ${pathType === 'curved'
                            ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-900/50 scale-105'
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        Curved
                    </button>
                </div>
            </div>

            <div className="space-y-8">
                {/* General Settings */}
                <Section title="General">
                    <ControlGroup
                        label="Size"
                        description="Scale of the image relative to the canvas."
                        value={settings.size}
                        min={10}
                        max={200}
                        onChange={v => handleChange('size', v)}
                    />
                </Section>

                <div className="h-px bg-white/10" />

                {/* Paper Edge Settings */}
                <Section title="Paper Edge">
                    <div className="grid grid-cols-1 gap-6">
                        <ControlGroup
                            label="Thickness"
                            description="Width of the white paper border around the image."
                            value={settings.edgeThickness}
                            min={0}
                            max={50}
                            onChange={v => handleChange('edgeThickness', v)}
                        />
                        <ControlGroup
                            label="Roughness"
                            description="Amplitude of the tears. Higher values make bigger rips."
                            value={settings.edgeRoughness}
                            min={0}
                            max={50}
                            onChange={v => handleChange('edgeRoughness', v)}
                        />
                        <ControlGroup
                            label="Detail"
                            description="Number of jagged points. Higher values make finer, more frequent tears."
                            value={settings.edgeDetail}
                            min={1}
                            max={20}
                            step={1}
                            onChange={v => handleChange('edgeDetail', v)}
                        />
                        <ControlGroup
                            label="Cutout Style"
                            description="Chaos factor. Controls how random and jagged the tears look."
                            value={settings.cutoutStyle}
                            min={0}
                            max={100}
                            onChange={v => handleChange('cutoutStyle', v)}
                        />
                    </div>
                </Section>

                <div className="h-px bg-white/10" />

                {/* Texture Settings */}
                <Section title="Texture">
                    <ControlGroup
                        label="Texture Strength"
                        description="Opacity of the crumpled paper overlay. Makes it look like real paper."
                        value={settings.textureStrength}
                        min={0}
                        max={100}
                        onChange={v => handleChange('textureStrength', v)}
                    />
                </Section>

                <div className="h-px bg-white/10" />

                {/* Shadow Settings */}
                <Section title="Shadow">
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                        <ControlGroup label="Offset X" description="Horizontal shadow position." value={settings.shadowOffsetX} min={-50} max={50} onChange={v => handleChange('shadowOffsetX', v)} />
                        <ControlGroup label="Offset Y" description="Vertical shadow position." value={settings.shadowOffsetY} min={-50} max={50} onChange={v => handleChange('shadowOffsetY', v)} />
                        <ControlGroup label="Blur" description="Softness of the shadow edge." value={settings.shadowBlur} min={0} max={50} onChange={v => handleChange('shadowBlur', v)} />
                        <ControlGroup label="Opacity" description="Darkness of the shadow." value={settings.shadowOpacity} min={0} max={1} step={0.01} onChange={v => handleChange('shadowOpacity', v)} />
                    </div>
                </Section>

                <div className="h-px bg-white/10" />

                {/* Animation Settings */}
                <Section title="Animation">
                    <div className="grid grid-cols-1 gap-6">
                        <ControlGroup
                            label="Wiggle Speed"
                            description="How fast the paper texture and position vibrates."
                            value={settings.wiggleSpeed}
                            min={0}
                            max={20}
                            step={0.1}
                            onChange={v => handleChange('wiggleSpeed', v)}
                        />
                        <ControlGroup
                            label="Wiggle Amp"
                            description="How much the paper shakes in place (stop-motion effect)."
                            value={settings.wiggleAmp}
                            min={0}
                            max={50}
                            onChange={v => handleChange('wiggleAmp', v)}
                        />
                    </div>
                </Section>
            </div>

            {/* Export Button */}
            <button
                className="mt-6 w-full py-5 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:via-blue-400 hover:to-cyan-400 text-white rounded-2xl font-bold shadow-2xl shadow-blue-900/50 hover:shadow-blue-800/60 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-2xl disabled:hover:from-blue-600 text-base hover:-translate-y-1 active:translate-y-0 group"
                onClick={onExport}
                disabled={isExporting}
            >
                {isExporting ? <span className="animate-spin">⏳</span> : <Download size={22} className="group-hover:scale-110 transition-transform duration-300" />}
                <span className="text-lg">{isExporting ? 'Exporting...' : 'Export Video'}</span>
            </button>

            <div className="pt-4 text-xs text-gray-500 text-center">
                <p>Click on canvas to add points.</p>
                <p>Right click to clear path.</p>
            </div>
        </div>
    );
};

const Section = ({ title, children }) => (
    <div className="space-y-4">
        <h3 className="font-semibold text-white/90 text-sm uppercase tracking-wider">{title}</h3>
        <div className="pl-1">
            {children}
        </div>
    </div>
);

const ControlGroup = ({ label, description, value, min, max, step = 1, onChange }) => (
    <div className="group">
        <div className="flex justify-between items-center mb-2">
            <label className="text-gray-300 font-medium text-sm">{label}</label>
            <span className="text-gray-400 font-mono text-xs bg-white/5 px-2 py-1 rounded-md border border-white/5">{typeof value === 'number' && !Number.isInteger(value) ? value.toFixed(2) : value}</span>
        </div>
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full range-slider bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400 transition-all"
        />
    </div>
);

export default Sidebar;
