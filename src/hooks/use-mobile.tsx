import * as React from "react"

const MOBILE_BREAKPOINT = 768

// This hook is now safe from hydration errors.
// It defaults to `false` on the server and during the initial client render.
// It then updates to the correct value after the component has mounted on the client.
// This prevents the server and client from rendering different initial UIs.
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false)

  React.useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }

    // Check on mount (once)
    checkDevice()

    // Add event listener for window resize
    window.addEventListener("resize", checkDevice)

    // Remove event listener on cleanup
    return () => window.removeEventListener("resize", checkDevice)
  }, [])

  return isMobile
}
