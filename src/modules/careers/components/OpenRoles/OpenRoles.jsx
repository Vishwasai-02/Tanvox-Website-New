import { useMemo, useRef, useState } from 'react';
import { Button } from '../../../../components/common/Button/Button';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { SITE_META } from '../../../../data/siteData';
import { OPEN_ROLES } from '../../data/careersData';
import './OpenRoles.css';

const MAX_SKILLS = 4;

const EXPERIENCE_OPTIONS = [
  { value: 'all', label: 'All Experiences' },
  { value: '0-2', label: '0-2 Years', min: 0, max: 2 },
  { value: '3-5', label: '3-5 Years', min: 3, max: 5 },
  { value: '6+', label: '6+ Years', min: 6, max: Infinity },
];

// Reads "2-4 Years" as { min: 2, max: 4 } and "6+ Years" as { min: 6, max: Infinity }
function parseExperience(text = '') {
  const nums = text.match(/\d+/g)?.map(Number) ?? [];
  if (nums.length === 0) return null;
  const min = nums[0];
  const max = text.includes('+') ? Infinity : nums[1] ?? nums[0];
  return { min, max };
}

// A role matches when its experience range overlaps the selected range
function matchesExperience(role, value) {
  if (value === 'all') return true;
  const option = EXPERIENCE_OPTIONS.find((o) => o.value === value);
  const range = parseExperience(role.experience);
  if (!option || !range) return false;
  return range.min <= option.max && range.max >= option.min;
}

function matchesSearch(role, query) {
  if (!query) return true;
  const haystack = [
    role.title,
    role.category,
    role.location,
    role.summary,
    ...(role.skills ?? []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return haystack.includes(query);
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

function RoleCard({ role, onApply, onViewDetails }) {
  const skills = role.skills ?? [];
  const visibleSkills = skills.slice(0, MAX_SKILLS);
  const hiddenCount = skills.length - visibleSkills.length;

  return (
    <article className="tanvox-careers-role-card">
      <header className="tanvox-careers-role-card-top">
        {role.category && (
          <span className="tanvox-careers-role-tag">{role.category}</span>
        )}
        {role.type && (
          <span className="tanvox-careers-role-type">{role.type}</span>
        )}
      </header>

      <h3 className="tanvox-careers-role-title">{role.title}</h3>

      <div className="tanvox-careers-role-meta">
        {role.location && (
          <span><PinIcon />{role.location}</span>
        )}
        {role.experience && (
          <span><BriefcaseIcon />{role.experience}</span>
        )}
      </div>

      {role.summary && (
        <p className="tanvox-careers-role-summary">{role.summary}</p>
      )}

      {skills.length > 0 && (
        <ul className="tanvox-careers-role-skills">
          {visibleSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
          {hiddenCount > 0 && <li className="more">+{hiddenCount}</li>}
        </ul>
      )}

      <div className="tanvox-careers-role-actions">
        <Button
          variant="ghost"
          magnetic={false}
          onClick={() => onViewDetails?.(role)}
        >
          View Details
        </Button>
        <Button
          variant="primary"
          magnetic={false}
          onClick={() => onApply(role.title)}
        >
          Apply →
        </Button>
      </div>
    </article>
  );
}

export function OpenRoles({ onApply, onViewDetails }) {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [location, setLocation] = useState('all');
  const [experience, setExperience] = useState('all');

  const count = OPEN_ROLES.length;

  const categories = useMemo(
    () => ['All', ...new Set(OPEN_ROLES.map((role) => role.category).filter(Boolean))],
    []
  );

  const locations = useMemo(
    () => [...new Set(OPEN_ROLES.map((role) => role.location).filter(Boolean))],
    []
  );

  const filteredRoles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OPEN_ROLES.filter(
      (role) =>
        matchesSearch(role, q) &&
        (category === 'All' || role.category === category) &&
        (location === 'all' || role.location === location) &&
        matchesExperience(role, experience)
    );
  }, [query, category, location, experience]);

  const hasActiveFilters =
    query.trim() !== '' || category !== 'All' || location !== 'all' || experience !== 'all';

  const clearFilters = () => {
    setQuery('');
    setCategory('All');
    setLocation('all');
    setExperience('all');
  };

  return (
    <div ref={sectionRef} className="tanvox-careers-open-roles">
      <Section id="roles" eyebrow="Open roles" title="Current openings">
        {count > 0 ? (
          <>
            <div className="tanvox-careers-filters">
              <div className="tanvox-careers-filter-bar">
                <label className="tanvox-careers-search">
                  <SearchIcon />
                  <input
                    type="search"
                    placeholder="Search jobs by title, skill, or keyword"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search jobs"
                  />
                </label>

                <div className="tanvox-careers-select-group">
                  <label className="tanvox-careers-select">
                    <span>Experience</span>
                    <select
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                    >
                      {EXPERIENCE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="tanvox-careers-select">
                    <span>Location</span>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    >
                      <option value="all">All Locations</option>
                      {locations.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              <div className="tanvox-careers-category-pills" role="tablist" aria-label="Filter by category">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={category === cat}
                    className={`tanvox-careers-pill${category === cat ? ' is-active' : ''}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <p className="tanvox-careers-open-roles-count">
              Showing <strong>{filteredRoles.length}</strong> of {count}{' '}
              {count === 1 ? 'opening' : 'openings'}
            </p>

            {filteredRoles.length > 0 ? (
              <div className="tanvox-careers-role-grid">
                {filteredRoles.map((role) => (
                  <RoleCard
                    key={role.id ?? role.title}
                    role={role}
                    onApply={onApply}
                    onViewDetails={onViewDetails}
                  />
                ))}
              </div>
            ) : (
              <div className="tanvox-careers-no-results">
                <p>No openings match your filters.</p>
                <button type="button" className="tanvox-careers-clear" onClick={clearFilters}>
                  Clear filters
                </button>
              </div>
            )}

            {hasActiveFilters && filteredRoles.length > 0 && (
              <div className="tanvox-careers-clear-row">
                <button type="button" className="tanvox-careers-clear" onClick={clearFilters}>
                  Clear filters
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="tanvox-careers-open-roles-empty">
            <p className="tanvox-pg-lead">
              We have no open roles right now, but we are always glad to meet good engineers.
            </p>
            <a
              className="tanvox-careers-open-roles-mail"
              href={`mailto:${SITE_META.email}?subject=CV`}
            >
              Send us your CV
            </a>
          </div>
        )}
      </Section>
    </div>
  );
}

export default OpenRoles;