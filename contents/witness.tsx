/**
 * Displays a witness message on the page when the extension is recording activity.
 * This is a content script that runs in the context of the web page.
 * It checks if the extension is active and recording activity, and if so, it displays a message to the user.
 */

import cssText from "data-text:~/contents/witness.css"

import { Storage } from "@plasmohq/storage"

import "./witness.css"

import type { PlasmoCSConfig, PlasmoGetOverlayAnchor } from "plasmo"
// import { DEFAULT_SETTINGS } from "~constants"
import { useState } from "react"
import { useInterval } from "usehooks-ts"

import { DEFAULT_SETTINGS } from "~constants"
import { getPlatform } from "~helpers"
import type { Settings } from "~types/settings"

export {}

/**
 * Content script config
 */
export const config: PlasmoCSConfig = {
  matches: [
    "https://www.youtube.com/*",
    "http://www.youtube.com/*",
    "https://youtube.com/*",
    "http://youtube.com/*",
    "https://youtu.be/*",
    "https://www.twitch.tv/*",
    "https://tiktok.com/*"
  ]
  // world: "MAIN"
}

export const getStyle = () => {
  const style = document.createElement("style")
  style.textContent = cssText
  return style
}

export const getOverlayAnchor: PlasmoGetOverlayAnchor = async () =>
  document.querySelector(`body`)

const storage = new Storage({
  area: "local"
  // copiedKeyList: ["shield-modulation"],
})

const Witness = () => {
  const [isActive, setIsActive] = useState(false)

  // useEffect(() => {
  //   storage.get("lore-selfie-settings")
  //   .then((settings = DEFAULT_SETTINGS) => {
  //     const platform = getPlatform(window.location.href);
  //     if (settings && settings.recordActivity && settings.recordOnPlatforms.includes(platform)) {
  //       setIsActive(true);
  //     }
  //   })
  // }, []);

  useInterval(() => {
    storage
      .get("lore-selfie-settings")
      // @ts-expect-error storage returns object instead of string
      .then((settings: Settings = DEFAULT_SETTINGS) => {
        const platform = getPlatform(window.location.href)
        if (
          settings &&
          settings.recordActivity &&
          settings.recordOnPlatforms.includes(platform)
        ) {
          setIsActive(true)
        }
      })
  }, 10 * 1000)

  if (!isActive) {
    return null
  }

  return (
    <span className="lore-selfie-witness-container">
      <span className="witness-text">
        Enregistrement en cours de votre activité par l'extension lore selfie
        (ces données ne sont jamais partagées automatiquement - retrouvez-les
        sur la page de l'extension)
      </span>
    </span>
  )
}

export default Witness
