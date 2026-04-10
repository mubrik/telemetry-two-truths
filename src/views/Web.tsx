import './Web.css'

export function Web() {
  return (
    <div className="web">
      <div className="web__container">
        <h1 className="web__title">Name Rotator</h1>
        <p className="web__description">
          This app rotates through a list of names with personalized messages
          to grab shopper attention on digital displays.
        </p>
        <p className="web__description">
          Configure the message template, names list, cycle interval, and colors in the Settings panel.
        </p>
        <div className="web__info">
          <div className="web__info-item">
            <span className="web__info-label">Features</span>
            <span className="web__info-value">Configurable messages, shuffle mode, custom colors</span>
          </div>
          <div className="web__info-item">
            <span className="web__info-label">Runs In</span>
            <span className="web__info-value">Digital Signage Devices</span>
          </div>
          <div className="web__info-item">
            <span className="web__info-label">Use Cases</span>
            <span className="web__info-value">Retail, Wayfinding, Attention-Grabbing Displays</span>
          </div>
        </div>
        <a
          className="web__docs-link"
          href="https://docs.telemetryos.com/docs/sdk-getting-started"
          target="_blank"
          rel="noreferrer"
        >
          Documentation
        </a>
      </div>
    </div>
  )
}
