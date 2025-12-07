import React from 'react';
import { Download, Upload, Eye, EyeOff, Info } from 'lucide-react';

const Sidebar = ({ settings, setSettings, onUpload, onBackgroundUpload, onExport, isExporting, showTrajectory, setShowTrajectory, pathType, setPathType }) => {
    const handleChange = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: parseFloat(value) }));
    };

    return (
        <div className="w-80 h-full bg-[#1e1e1e]/90 backdrop-blur-md border-l border-white/10 p-6 flex flex-col gap-6 overflow-y-auto text-sm text-gray-300 font-sans shadow-xl z-10">
            <h2 className="text-xl font-bold text-white tracking-tight">Animation Settings</h2>

            {/* File Operations */}
            <div className="grid grid-cols-2 gap-3">
                <label className="btn-secondary flex items-center justify-center gap-2 cursor-pointer p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5" title="Upload Main Image">
                    <Upload size={16} />
                    <span>Image</span>
                    <input type="file" className="hidden" accept="image/png,image/jpeg" onChange={onUpload} />
                </label>
                <label className="btn-secondary flex items-center justify-center gap-2 cursor-pointer p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5" title="Upload Background Image">
                    <Upload size={16} />
                    <span>BG</span>
                    <input type="file" className="hidden" accept="image/png,image/jpeg" onChange={onBackgroundUpload} />
                </label>
            </div>

            {/* Trajectory Controls */}
            <div className="flex flex-col gap-2">
                <button
                    onClick={() => setShowTrajectory(!showTrajectory)}
                    className={`flex items-center justify-between p-3 rounded-lg border transition-all ${showTrajectory ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-white/5 border-white/5 text-gray-400'}`}
                >
                    <span className="font-medium">Show Trajectory Path</span>
                    {showTrajectory ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>

                <div className="flex bg-white/5 p-1 rounded-lg border border-white/5">
                    <button
                        onClick={() => setPathType('linear')}
                        className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${pathType === 'linear' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                    >
                        Linear
                    </button>
                    <button
                        onClick={() => setPathType('curved')}
                        className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${pathType === 'curved' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                    >
                        Curved
                    </button>
                </div>
            </div>

            <div className="space-y-6">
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
                    <ControlGroup label="Offset X" description="Horizontal shadow position." value={settings.shadowOffsetX} min={-50} max={50} onChange={v => handleChange('shadowOffsetX', v)} />
                    <ControlGroup label="Offset Y" description="Vertical shadow position." value={settings.shadowOffsetY} min={-50} max={50} onChange={v => handleChange('shadowOffsetY', v)} />
                    <ControlGroup label="Blur" description="Softness of the shadow edge." value={settings.shadowBlur} min={0} max={50} onChange={v => handleChange('shadowBlur', v)} />
                    <ControlGroup label="Opacity" description="Darkness of the shadow." value={settings.shadowOpacity} min={0} max={1} step={0.01} onChange={v => handleChange('shadowOpacity', v)} />
                </Section>

                <div className="h-px bg-white/10" />

                {/* Animation Settings */}
                <Section title="Animation">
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
                </Section>
            </div>

            {/* Export Button */}
            <button
                className="mt-4 w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={onExport}
                disabled={isExporting}
            >
                {isExporting ? <span className="animate-spin">⏳</span> : <Download size={20} />}
                <span>{isExporting ? 'Exporting...' : 'Export Video'}</span>
            </button>

            <div className="pt-4 text-xs text-gray-500 text-center">
                <p>Click on canvas to add points.</p>
                <p>Right click to clear path.</p>
            </div>
        </div>
    );
};

const Section = ({ title, children }) => (
    <div className="space-y-3">
        <h3 className="font-semibold text-white/90 text-sm uppercase tracking-wider">{title}</h3>
        <div className="space-y-4 pl-1">
            {children}
        </div>
    </div>
);

const ControlGroup = ({ label, description, value, min, max, step = 1, onChange }) => (
    <div className="group">
        <div className="flex justify-between items-center mb-1.5">
            <div className="flex items-center gap-1.5">
                <label className="text-gray-300 font-medium">{label}</label>
                {description && (
                    <div className="relative group/tooltip">
                        <Info size={12} className="text-gray-500 cursor-help" />
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/90 text-white text-xs rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                            {description}
                        </div>
                    </div>
                )}
            </div>
            <span className="text-gray-400 font-mono text-xs bg-white/5 px-1.5 py-0.5 rounded">{typeof value === 'number' && !Number.isInteger(value) ? value.toFixed(2) : value}</span>
        </div>
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400 transition-all"
        />
    </div>
);

export default Sidebar;
