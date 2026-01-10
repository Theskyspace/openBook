import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative } from "../util/path"
import { FullSlug } from "../util/path"

interface NavLink {
  name: string
  href: string
}

interface Options {
  links: NavLink[]
}

export default ((opts?: Options) => {
  const Navigation: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
    const links = opts?.links ?? []
    return (
      <nav class={`nav-links ${displayClass ?? ""}`}>
        <button class="mobile-menu-btn" aria-label="Toggle menu">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <div class="nav-overlay"></div>
        <div class="nav-menu">
          <button class="nav-close" aria-label="Close menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <ul>
            {links.map((link) => (
              <li>
                <a href={resolveRelative(fileData.slug!, link.href as FullSlug)}>{link.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    )
  }

  Navigation.css = `
    .nav-links {
      margin-top: 1rem;
    }
    .nav-links ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .nav-links a {
      color: var(--darkgray);
      text-decoration: none;
      font-size: 0.95rem;
      transition: color 0.2s ease;
    }
    .nav-links a:hover {
      color: var(--dark);
    }

    /* Mobile menu button - hidden on desktop */
    .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      color: var(--dark);
      cursor: pointer;
      padding: 0.5rem;
      margin: -0.5rem;
    }

    /* Nav overlay */
    .nav-overlay {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 998;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .nav-overlay.active {
      opacity: 1;
    }

    /* Nav menu panel */
    .nav-menu {
      display: contents;
    }
    .nav-close {
      display: none;
    }

    /* Mobile styles */
    @media (max-width: 800px) {
      .mobile-menu-btn {
        display: block;
      }

      .nav-overlay {
        display: block;
        pointer-events: none;
      }
      .nav-overlay.active {
        pointer-events: auto;
      }

      .nav-menu {
        display: flex;
        flex-direction: column;
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        width: 260px;
        background: var(--light);
        z-index: 999;
        padding: 2rem;
        transform: translateX(-100%);
        transition: transform 0.3s ease;
      }
      .nav-menu.active {
        transform: translateX(0);
      }

      .nav-close {
        display: block;
        background: none;
        border: none;
        color: var(--dark);
        cursor: pointer;
        padding: 0.5rem;
        margin: -0.5rem;
        margin-bottom: 1.5rem;
        align-self: flex-end;
      }

      .nav-menu ul {
        gap: 1rem;
      }
      .nav-menu a {
        font-size: 1.1rem;
      }
    }
  `

  Navigation.afterDOMLoaded = `
    const menuBtn = document.querySelector('.mobile-menu-btn')
    const closeBtn = document.querySelector('.nav-close')
    const navMenu = document.querySelector('.nav-menu')
    const navOverlay = document.querySelector('.nav-overlay')

    function openMenu() {
      navMenu?.classList.add('active')
      navOverlay?.classList.add('active')
      document.body.style.overflow = 'hidden'
    }

    function closeMenu() {
      navMenu?.classList.remove('active')
      navOverlay?.classList.remove('active')
      document.body.style.overflow = ''
    }

    menuBtn?.addEventListener('click', openMenu)
    closeBtn?.addEventListener('click', closeMenu)
    navOverlay?.addEventListener('click', closeMenu)

    // Close on link click
    navMenu?.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu)
    })
  `

  return Navigation
}) satisfies QuartzComponentConstructor
