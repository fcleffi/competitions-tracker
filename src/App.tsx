import React, { useState, useMemo, useEffect } from 'react';
import { Calendar, TrendingUp, Trophy, Globe, Plus, Search, Edit2, Trash2, Eye, X, Check, Upload, CheckSquare, Square, AlertCircle } from 'lucide-react';
import { supabase, Competition } from './lib/supabase';
import { importAllCompetitions } from './utils/importData';

const SoccerCoverageApp = () => {
  const [view, setView] = useState('dashboard');
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterConfederation, setFilterConfederation] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterTier, setFilterTier] = useState('all');
  const [filterCountry, setFilterCountry] = useState('all');
  const [filterChecklist, setFilterChecklist] = useState('all');
  const [dateRangeStart, setDateRangeStart] = useState('');
  const [dateRangeEnd, setDateRangeEnd] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingCompetition, setEditingCompetition] = useState<Competition | null>(null);
  const [viewingCompetition, setViewingCompetition] = useState<Competition | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCompetitions();
  }, []);

  const loadCompetitions = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from('competitions')
        .select('*')
        .order('start_date', { ascending: true });

      if (error) throw error;
      setCompetitions(data || []);
    } catch (err) {
      console.error('Error loading competitions:', err);
      setError('Failed to load competitions');
    } finally {
      setLoading(false);
    }
  };

  const createCompetition = async (competitionData: Omit<Competition, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      console.log('=== CREATING COMPETITION ===');
      console.log('Data being sent:', competitionData);

      const { data, error } = await supabase
        .from('competitions')
        .insert([competitionData])
        .select()
        .single();

      console.log('Supabase response:', { data, error });

      if (error) throw error;
      setCompetitions([...competitions, data]);
      console.log('✅ Competition created successfully');
      return true;
    } catch (err) {
      console.error('❌ Error creating competition:', err);
      console.error('Full error object:', JSON.stringify(err, null, 2));
      setError('Failed to create competition');
      return false;
    }
  };

  const updateCompetition = async (id: string, competitionData: Partial<Competition>) => {
    try {
      console.log('=== UPDATING COMPETITION ===');
      console.log('Competition ID:', id);
      console.log('Data being sent:', competitionData);

      const { data, error } = await supabase
        .from('competitions')
        .update(competitionData)
        .eq('id', id)
        .select()
        .single();

      console.log('Supabase response:', { data, error });

      if (error) throw error;
      setCompetitions(competitions.map(c => c.id === id ? data : c));
      console.log('✅ Competition updated successfully');
      return true;
    } catch (err) {
      console.error('❌ Error updating competition:', err);
      console.error('Full error object:', JSON.stringify(err, null, 2));
      setError('Failed to update competition');
      return false;
    }
  };

  const deleteCompetition = async (id: string) => {
    try {
      const { error } = await supabase
        .from('competitions')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setCompetitions(competitions.filter(c => c.id !== id));
      return true;
    } catch (err) {
      console.error('Error deleting competition:', err);
      setError('Failed to delete competition');
      return false;
    }
  };

  const handleImportData = async () => {
    if (!confirm('This will replace ALL existing competitions with data from the CSV. Continue?')) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await importAllCompetitions();
      await loadCompetitions();
      alert('✅ Successfully imported all competitions!');
    } catch (err) {
      console.error('Error importing data:', err);
      setError('Failed to import competitions');
      alert('❌ Failed to import competitions. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  const getCompetitionStatus = (startDate: string, endDate: string) => {
    if (!startDate || !endDate) return 'unknown';
    const today = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (today >= start && today <= end) return 'active';
    if (today < start) return 'upcoming';
    return 'finished';
  };

  const getDaysUntil = (date: string) => {
    if (!date) return null;
    const today = new Date();
    const target = new Date(date);
    const diff = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const isCompetitionActiveInDateRange = (comp: Competition, rangeStart: string, rangeEnd: string) => {
    if (!rangeStart || !rangeEnd || !comp.start_date || !comp.end_date) return false;

    const searchStart = new Date(rangeStart);
    const searchEnd = new Date(rangeEnd);
    const compStart = new Date(comp.start_date);
    const compEnd = new Date(comp.end_date);

    return compStart <= searchEnd && compEnd >= searchStart;
  };

  const isChecklistComplete = (comp: Competition) => {
    return comp.checklist_dates_reviewed && comp.checklist_info_reviewed &&
           comp.checklist_links_reviewed && comp.checklist_logos_reviewed;
  };

  const needsReview = (comp: Competition) => {
    const status = getCompetitionStatus(comp.start_date, comp.end_date);
    return (status === 'active' || status === 'upcoming') && !isChecklistComplete(comp);
  };

  const filteredCompetitions = useMemo(() => {
    const filtered = competitions.filter(comp => {
      const matchesSearch = comp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           comp.country.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesConfederation = filterConfederation === 'all' || comp.confederation === filterConfederation;
      const matchesTier = filterTier === 'all' || comp.tier === filterTier;
      const matchesCountry = filterCountry === 'all' || comp.country === filterCountry;
      const status = getCompetitionStatus(comp.start_date, comp.end_date);
      const matchesStatus = filterStatus === 'all' || status === filterStatus;
      const matchesDateRange = (!dateRangeStart && !dateRangeEnd) ||
                               (dateRangeStart && dateRangeEnd && isCompetitionActiveInDateRange(comp, dateRangeStart, dateRangeEnd));
      const matchesChecklist = filterChecklist === 'all' ||
                              (filterChecklist === 'needs_review' && needsReview(comp)) ||
                              (filterChecklist === 'complete' && isChecklistComplete(comp));

      return matchesSearch && matchesConfederation && matchesTier && matchesCountry && matchesStatus && matchesDateRange && matchesChecklist;
    });

    return filtered.sort((a, b) => {
      const statusA = getCompetitionStatus(a.start_date, a.end_date);
      const statusB = getCompetitionStatus(b.start_date, b.end_date);

      const statusPriority = { active: 1, upcoming: 2, finished: 3, unknown: 4 };
      const priorityA = statusPriority[statusA];
      const priorityB = statusPriority[statusB];

      if (priorityA !== priorityB) {
        return priorityA - priorityB;
      }

      if (statusA === 'active' || statusA === 'upcoming') {
        return new Date(a.start_date).getTime() - new Date(b.start_date).getTime();
      }

      if (statusA === 'finished') {
        return new Date(b.end_date).getTime() - new Date(a.end_date).getTime();
      }

      return 0;
    });
  }, [competitions, searchTerm, filterConfederation, filterTier, filterCountry, filterStatus, filterChecklist, dateRangeStart, dateRangeEnd]);

  const metrics = useMemo(() => {
    const active = competitions.filter(c => getCompetitionStatus(c.start_date, c.end_date) === 'active').length;
    const upcoming = competitions.filter(c => getCompetitionStatus(c.start_date, c.end_date) === 'upcoming').length;
    const totalGames = competitions.reduce((sum, c) => sum + (c.total_games || 0), 0);

    const byConfederation = competitions.reduce((acc, c) => {
      acc[c.confederation] = (acc[c.confederation] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return { total: competitions.length, active, upcoming, totalGames, byConfederation };
  }, [competitions]);

  const upcomingEvents = useMemo(() => {
    const today = new Date();
    const in60Days = new Date(today.getTime() + 60 * 24 * 60 * 60 * 1000);

    return competitions
      .filter(c => {
        const start = new Date(c.start_date);
        return start > today && start <= in60Days;
      })
      .sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime())
      .slice(0, 5);
  }, [competitions]);

  const uniqueTiers = useMemo(() => {
    const tiers = [...new Set(competitions.map(c => c.tier))].filter(Boolean);
    return tiers.sort();
  }, [competitions]);

  const uniqueCountries = useMemo(() => {
    const countries = [...new Set(competitions.map(c => c.country))].filter(Boolean);
    return countries.sort();
  }, [competitions]);

  const CompetitionModal = () => {
    const [formData, setFormData] = useState(editingCompetition || {
      name: '', confederation: 'UEFA', country: '', tier: '1',
      total_games: 0, games_per_date: '', official_source: '',
      soccerway: '', dsg: '', start_date: '', end_date: ''
    });

    useEffect(() => {
      if (editingCompetition) {
        setFormData(editingCompetition);
      } else {
        setFormData({
          name: '', confederation: 'UEFA', country: '', tier: '1',
          total_games: 0, games_per_date: '', official_source: '',
          soccerway: '', dsg: '', start_date: '', end_date: ''
        });
      }
    }, [editingCompetition]);

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      console.log('\n🚀 FORM SUBMITTED');
      console.log('Is editing?', !!editingCompetition);
      console.log('Form data:', formData);

      let success = false;

      if (editingCompetition) {
        console.log('📝 Editing existing competition...');
        const { id, created_at, updated_at, ...updateData } = formData as Competition;
        console.log('Update data (after removing system fields):', updateData);
        success = await updateCompetition(editingCompetition.id, updateData);
      } else {
        console.log('➕ Creating new competition...');
        success = await createCompetition(formData as Omit<Competition, 'id' | 'created_at' | 'updated_at'>);
      }

      console.log('Operation result:', success ? '✅ Success' : '❌ Failed');

      if (success) {
        setShowModal(false);
        setEditingCompetition(null);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">
              {editingCompetition ? 'Edit Competition' : 'New Competition'}
            </h2>
            <button onClick={() => { setShowModal(false); setEditingCompetition(null); }}
                    className="text-gray-500 hover:text-gray-700">
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Competition Name *</label>
                <input type="text" required value={formData.name}
                       onChange={(e) => setFormData({...formData, name: e.target.value})}
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confederation *</label>
                <select value={formData.confederation}
                        onChange={(e) => setFormData({...formData, confederation: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="UEFA">UEFA</option>
                  <option value="CONMEBOL">CONMEBOL</option>
                  <option value="CONCACAF">CONCACAF</option>
                  <option value="CAF">CAF</option>
                  <option value="AFC">AFC</option>
                  <option value="OFC">OFC</option>
                  <option value="Mundial">World</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Country/Region *</label>
                <input type="text" required value={formData.country}
                       onChange={(e) => setFormData({...formData, country: e.target.value})}
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tier/Level</label>
                <input type="text" value={formData.tier}
                       onChange={(e) => setFormData({...formData, tier: e.target.value})}
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Total Games</label>
                <input type="number" value={formData.total_games}
                       onChange={(e) => setFormData({...formData, total_games: parseInt(e.target.value) || 0})}
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
                <input type="date" required value={formData.start_date}
                       onChange={(e) => setFormData({...formData, start_date: e.target.value})}
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Date *</label>
                <input type="date" required value={formData.end_date}
                       onChange={(e) => setFormData({...formData, end_date: e.target.value})}
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Official Source</label>
                <input type="url" value={formData.official_source}
                       onChange={(e) => setFormData({...formData, official_source: e.target.value})}
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                       placeholder="https://" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Soccerway URL</label>
                <input type="url" value={formData.soccerway}
                       onChange={(e) => setFormData({...formData, soccerway: e.target.value})}
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                       placeholder="https://" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">DSG URL</label>
                <input type="url" value={formData.dsg}
                       onChange={(e) => setFormData({...formData, dsg: e.target.value})}
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                       placeholder="https://" />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button type="submit"
                      className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium transition-colors flex items-center justify-center gap-2">
                <Check size={20} />
                {editingCompetition ? 'Update' : 'Create Competition'}
              </button>
              <button type="button" onClick={() => { setShowModal(false); setEditingCompetition(null); }}
                      className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 font-medium transition-colors">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const toggleChecklist = async (competitionId: string, field: string, value: boolean) => {
    try {
      const { data, error } = await supabase
        .from('competitions')
        .update({ [field]: value })
        .eq('id', competitionId)
        .select()
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setCompetitions(competitions.map(c => c.id === competitionId ? data : c));
        if (viewingCompetition?.id === competitionId) {
          setViewingCompetition(data);
        }
      }
    } catch (err) {
      console.error('Error updating checklist:', err);
      setError('Failed to update checklist');
    }
  };

  const ChecklistItem = ({ label, checked, onToggle }: { label: string; checked: boolean; onToggle: () => void }) => (
    <button
      onClick={onToggle}
      className="w-full flex items-center gap-3 p-3 hover:bg-white rounded-lg transition-colors group"
    >
      {checked ? (
        <CheckSquare size={20} className="text-green-600 flex-shrink-0" />
      ) : (
        <Square size={20} className="text-gray-400 group-hover:text-gray-600 flex-shrink-0" />
      )}
      <span className={`text-left ${checked ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
        {label}
      </span>
    </button>
  );

  const ViewModal = ({ competition }: { competition: Competition }) => {
    const status = getCompetitionStatus(competition.start_date, competition.end_date);
    const daysUntilStart = getDaysUntil(competition.start_date);
    const daysUntilEnd = getDaysUntil(competition.end_date);

    const statusConfig = {
      active: { label: 'In Season', color: 'bg-green-100 text-green-800', icon: '🟢' },
      upcoming: { label: 'Upcoming', color: 'bg-yellow-100 text-yellow-800', icon: '🟡' },
      finished: { label: 'Finished', color: 'bg-gray-100 text-gray-800', icon: '⚫' },
      unknown: { label: 'Unknown', color: 'bg-gray-100 text-gray-800', icon: '❓' }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white mb-2">{competition.name}</h2>
                <div className="flex items-center gap-3 text-blue-100">
                  <span className="flex items-center gap-1">
                    <Globe size={16} />
                    {competition.country}
                  </span>
                  <span className="flex items-center gap-1">
                    <Trophy size={16} />
                    {competition.confederation}
                  </span>
                </div>
              </div>
              <button onClick={() => setViewingCompetition(null)}
                      className="text-white hover:text-blue-100">
                <X size={24} />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 font-medium">Current Status</span>
                <span className={`px-4 py-2 rounded-full font-medium ${statusConfig[status].color}`}>
                  {statusConfig[status].icon} {statusConfig[status].label}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-sm text-blue-600 font-medium mb-1">Start Date</div>
                <div className="text-lg font-bold text-blue-900">{competition.start_date}</div>
                {daysUntilStart !== null && daysUntilStart > 0 && (
                  <div className="text-sm text-blue-600 mt-1">In {daysUntilStart} days</div>
                )}
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="text-sm text-purple-600 font-medium mb-1">End Date</div>
                <div className="text-lg font-bold text-purple-900">{competition.end_date}</div>
                {daysUntilEnd !== null && daysUntilEnd > 0 && (
                  <div className="text-sm text-purple-600 mt-1">In {daysUntilEnd} days</div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-gray-800 text-lg">General Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-500">Tier/Level</div>
                  <div className="font-medium text-gray-900">{competition.tier || 'N/A'}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Total Games</div>
                  <div className="font-medium text-gray-900">{competition.total_games || 0}</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-gray-800 text-lg">Links</h3>
              <div className="space-y-2">
                {competition.official_source && (
                  <a href={competition.official_source} target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-2 text-blue-600 hover:text-blue-700 hover:underline">
                    🔗 Official Source
                  </a>
                )}
                {competition.soccerway && (
                  <a href={competition.soccerway} target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-2 text-blue-600 hover:text-blue-700 hover:underline">
                    🔗 Soccerway
                  </a>
                )}
                {competition.dsg && (
                  <a href={competition.dsg} target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-2 text-blue-600 hover:text-blue-700 hover:underline">
                    🔗 DSG
                  </a>
                )}
              </div>
            </div>

            {(status === 'upcoming' || status === 'active') && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800 text-lg">Pre-Launch Checklist</h3>
                  <span className="text-sm text-gray-500">
                    {[competition.checklist_dates_reviewed, competition.checklist_info_reviewed,
                      competition.checklist_links_reviewed, competition.checklist_logos_reviewed].filter(Boolean).length} / 4 completed
                  </span>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <ChecklistItem
                    label="Review start and end dates"
                    checked={competition.checklist_dates_reviewed || false}
                    onToggle={() => toggleChecklist(competition.id, 'checklist_dates_reviewed', !competition.checklist_dates_reviewed)}
                  />
                  <ChecklistItem
                    label="Review general information"
                    checked={competition.checklist_info_reviewed || false}
                    onToggle={() => toggleChecklist(competition.id, 'checklist_info_reviewed', !competition.checklist_info_reviewed)}
                  />
                  <ChecklistItem
                    label="Review and verify all links"
                    checked={competition.checklist_links_reviewed || false}
                    onToggle={() => toggleChecklist(competition.id, 'checklist_links_reviewed', !competition.checklist_links_reviewed)}
                  />
                  <ChecklistItem
                    label="Review team logos/badges"
                    checked={competition.checklist_logos_reviewed || false}
                    onToggle={() => toggleChecklist(competition.id, 'checklist_logos_reviewed', !competition.checklist_logos_reviewed)}
                  />
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-4 border-t">
              <button onClick={() => {
                setViewingCompetition(null);
                setEditingCompetition(competition);
                setShowModal(true);
              }}
                      className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium transition-colors flex items-center justify-center gap-2">
                <Edit2 size={18} />
                Edit
              </button>
              <button onClick={() => setViewingCompetition(null)}
                      className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 font-medium transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const DashboardView = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Trophy size={32} />
            <span className="text-3xl font-bold">{metrics.total}</span>
          </div>
          <div className="text-blue-100">Total Competitions</div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp size={32} />
            <span className="text-3xl font-bold">{metrics.active}</span>
          </div>
          <div className="text-green-100">In Season</div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Calendar size={32} />
            <span className="text-3xl font-bold">{metrics.upcoming}</span>
          </div>
          <div className="text-yellow-100">Upcoming</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
             onClick={() => { setView('list'); setFilterChecklist('needs_review'); }}>
          <div className="flex items-center justify-between mb-2">
            <AlertCircle size={32} />
            <span className="text-3xl font-bold">{competitions.filter(needsReview).length}</span>
          </div>
          <div className="text-orange-100">Needs Review</div>
        </div>

        <div className="bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Globe size={32} />
            <span className="text-3xl font-bold">{metrics.totalGames}</span>
          </div>
          <div className="text-gray-100">Total Games</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Globe className="text-blue-600" />
          Coverage by Confederation
        </h2>
        <div className="space-y-4">
          {Object.entries(metrics.byConfederation)
            .sort((a, b) => b[1] - a[1])
            .map(([confederation, count]) => (
              <div key={confederation} className="flex items-center gap-4">
                <div className="w-32 font-medium text-gray-700">{confederation}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-8 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-full flex items-center justify-end px-3 text-white font-medium text-sm transition-all duration-500"
                    style={{ width: `${(count / metrics.total) * 100}%` }}
                  >
                    {count}
                  </div>
                </div>
                <div className="w-16 text-right text-gray-600 text-sm">
                  {((count / metrics.total) * 100).toFixed(1)}%
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Calendar className="text-blue-600" />
          Upcoming Starts (60 days)
        </h2>
        {upcomingEvents.length > 0 ? (
          <div className="space-y-3">
            {upcomingEvents.map(comp => {
              const daysUntil = getDaysUntil(comp.start_date);
              const needsChecklistReview = needsReview(comp);
              return (
                <div key={comp.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                     onClick={() => setViewingCompetition(comp)}>
                  <div className="flex items-center gap-2 flex-1">
                    <div>
                      <div className="font-medium text-gray-900">{comp.name}</div>
                      <div className="text-sm text-gray-500">{comp.country} • {comp.confederation}</div>
                    </div>
                    {needsChecklistReview && (
                      <AlertCircle size={18} className="text-orange-500" title="Needs checklist review" />
                    )}
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-blue-600">{comp.start_date}</div>
                    <div className="text-sm text-gray-500">In {daysUntil} days</div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No competitions starting in the next 60 days
          </div>
        )}
      </div>
    </div>
  );

  const CompetitionsListView = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by name or country..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <select
            value={filterConfederation}
            onChange={(e) => setFilterConfederation(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Confederations</option>
            <option value="UEFA">UEFA</option>
            <option value="CONMEBOL">CONMEBOL</option>
            <option value="CONCACAF">CONCACAF</option>
            <option value="CAF">CAF</option>
            <option value="AFC">AFC</option>
            <option value="OFC">OFC</option>
            <option value="WORLD">World</option>
          </select>

          <select
            value={filterCountry}
            onChange={(e) => setFilterCountry(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Countries</option>
            {uniqueCountries.map(country => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>

          <select
            value={filterTier}
            onChange={(e) => setFilterTier(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Tiers</option>
            {uniqueTiers.map(tier => (
              <option key={tier} value={tier}>{tier}</option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Statuses</option>
            <option value="active">In Season</option>
            <option value="upcoming">Upcoming</option>
            <option value="finished">Finished</option>
          </select>

          <select
            value={filterChecklist}
            onChange={(e) => setFilterChecklist(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Checklists</option>
            <option value="needs_review">Needs Review</option>
            <option value="complete">Complete</option>
          </select>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <Calendar size={18} className="text-blue-600" />
              Find competitions active within date range:
            </label>
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600">From:</label>
                <input
                  type="date"
                  value={dateRangeStart}
                  onChange={(e) => setDateRangeStart(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600">To:</label>
                <input
                  type="date"
                  value={dateRangeEnd}
                  onChange={(e) => setDateRangeEnd(e.target.value)}
                  min={dateRangeStart}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              {(dateRangeStart || dateRangeEnd) && (
                <button
                  onClick={() => { setDateRangeStart(''); setDateRangeEnd(''); }}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  Clear range
                </button>
              )}
            </div>
            {dateRangeStart && dateRangeEnd && (
              <div className="text-sm text-gray-600 bg-blue-50 px-4 py-2 rounded-lg">
                Showing {filteredCompetitions.length} competition{filteredCompetitions.length !== 1 ? 's' : ''} active between {new Date(dateRangeStart).toLocaleDateString()} and {new Date(dateRangeEnd).toLocaleDateString()}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b-2 border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Competition</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Country</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Confederation</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">End</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCompetitions.map(comp => {
                const status = getCompetitionStatus(comp.start_date, comp.end_date);
                const statusConfig = {
                  active: { label: 'In Season', color: 'bg-green-100 text-green-800' },
                  upcoming: { label: 'Upcoming', color: 'bg-yellow-100 text-yellow-800' },
                  finished: { label: 'Finished', color: 'bg-gray-100 text-gray-800' },
                  unknown: { label: 'Unknown', color: 'bg-gray-100 text-gray-800' }
                };

                const needsChecklistReview = needsReview(comp);

                return (
                  <tr key={comp.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div>
                          <div className="font-medium text-gray-900">{comp.name}</div>
                          <div className="text-sm text-gray-500">Tier {comp.tier}</div>
                        </div>
                        {needsChecklistReview && (
                          <div className="flex-shrink-0" title="Needs checklist review">
                            <AlertCircle size={20} className="text-orange-500" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">{comp.country}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full">
                        {comp.confederation}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${statusConfig[status].color}`}>
                        {statusConfig[status].label}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{comp.start_date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{comp.end_date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-2">
                        <button onClick={() => setViewingCompetition(comp)}
                                className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded-lg transition-colors">
                          <Eye size={18} />
                        </button>
                        <button onClick={() => { setEditingCompetition(comp); setShowModal(true); }}
                                className="text-green-600 hover:text-green-800 p-2 hover:bg-green-50 rounded-lg transition-colors">
                          <Edit2 size={18} />
                        </button>
                        <button onClick={() => deleteCompetition(comp.id)}
                                className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredCompetitions.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No competitions found with the applied filters
          </div>
        )}
      </div>

      <div className="text-sm text-gray-500 text-center">
        Showing {filteredCompetitions.length} of {competitions.length} competitions
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading competitions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">⚽ Soccer Coverage Manager</h1>
              <p className="text-gray-600 mt-1">Sports Coverage Management System</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleImportData}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 font-medium shadow-lg"
              >
                <Upload size={20} />
                Import CSV Data
              </button>
              <button
                onClick={() => { setShowModal(true); setEditingCompetition(null); }}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 font-medium shadow-lg"
              >
                <Plus size={20} />
                New Competition
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-8">
            <button
              onClick={() => setView('dashboard')}
              className={`py-4 px-2 border-b-2 font-medium transition-colors ${
                view === 'dashboard'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setView('list')}
              className={`py-4 px-2 border-b-2 font-medium transition-colors ${
                view === 'list'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Competitions List
            </button>
          </nav>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'dashboard' ? <DashboardView /> : <CompetitionsListView />}
      </main>

      {showModal && <CompetitionModal />}
      {viewingCompetition && <ViewModal competition={viewingCompetition} />}
    </div>
  );
};

export default SoccerCoverageApp;
