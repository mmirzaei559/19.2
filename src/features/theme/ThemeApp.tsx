import { useTheme, type Theme } from './theme-context'

const THEMES: { value: Theme; label: string }[] = [
  { value: 'dark', label: 'تیره' },
  { value: 'light', label: 'روشن' },
]

const CARDS = [
  { title: 'کارت اول', description: 'این کارت همان Context مشترک را مصرف می‌کند.' },
  { title: 'کارت دوم', description: 'با تغییر تم، همه‌ی مصرف‌کننده‌ها هم‌زمان تغییر می‌کنند.' },
  { title: 'کارت سوم', description: 'بدون Prop Drilling — داده از Provider می‌آید.' },
]

export function ThemeApp() {
  return (
    <section className="scenario">
      <ThemeHeader />
      <ThemePicker />
      <div className="theme-cards">
        {CARDS.map((card) => (
          <ThemeCard key={card.title} title={card.title} description={card.description} />
        ))}
      </div>
    </section>
  )
}

function ThemeHeader() {
  const { theme, toggleTheme } = useTheme()
  return (
    <div className="theme-header">
      <h2>سناریوی ۲: Context Provider</h2>
      <span className="spacer" />
      <button type="button" onClick={toggleTheme}>
        تغییر به تم {theme === 'dark' ? 'روشن' : 'تیره'}
      </button>
    </div>
  )
}

function ThemePicker() {
  const { theme, setTheme } = useTheme()
  return (
    <div className="theme-picker">
      <span>انتخاب تم:</span>
      {THEMES.map((option) => (
        <label key={option.value}>
          <input
            type="radio"
            name="theme"
            checked={theme === option.value}
            onChange={() => setTheme(option.value)}
          />
          {option.label}
        </label>
      ))}
    </div>
  )
}

function ThemeCard({ title, description }: { title: string; description: string }) {
  const { theme } = useTheme()
  return (
    <article className="theme-card" data-active={theme === 'light'}>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
