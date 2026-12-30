import Link from '@docusaurus/Link'
import AnnouncementBar from '@theme-original/AnnouncementBar'

export default function AnnouncementBarWrapper(): JSX.Element {
  return (
    <>
      <aside
        aria-label="Reduced motion"
        className="bg-primary-100 text-foreground hidden px-4 py-2 text-center text-sm motion-reduce:block"
      >
        Your device is set to reduce motion, so the focus tracker on this site
        appears on each element straight away. Most demos still move to show
        what it does.{' '}
        <Link className="text-current underline" to="/guides/reduced-motion">
          About reduced motion
        </Link>
      </aside>
      <AnnouncementBar />
    </>
  )
}
