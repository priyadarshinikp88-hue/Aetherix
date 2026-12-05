
import "../styles/PrivacyPolicy.css";

function DigitalVaultPrivacyPolicy() {
  return (
    <div className="privacy-page">
      <section className="privacy-hero">
        <span className="privacy-eyebrow">
          AETHERIX DIGITAL VAULT
        </span>

        <h1>Privacy Policy</h1>

        <p>
          Your privacy matters. Aetherix Digital Vault is designed
          to help protect your personal files and private information.
        </p>

        <span className="privacy-effective-date">
          Effective Date: December 1, 2026
        </span>
      </section>

      <section className="privacy-content">

        <div className="privacy-section">
          <h2>1. Introduction</h2>
          <p>
            Aetherix Digital Vault (“the App”) is a secure personal
            storage application developed by Aetherix. This Privacy
            Policy explains how the App handles, stores, and protects
            your information.
          </p>
          <p>
            We are committed to protecting your privacy and keeping
            your personal content secure.
          </p>
        </div>

        <div className="privacy-section">
          <h2>2. Information We Collect</h2>
          <p>
            Aetherix Digital Vault is designed to store your private
            content locally on your device.
          </p>
          <p>
            Depending on the features you use, the App may access:
          </p>
          <ul>
            <li>Photos and videos selected by you.</li>
            <li>Documents and files imported by you.</li>
            <li>Private notes created within the App.</li>
            <li>Security settings and vault-related information.</li>
          </ul>
          <p>
            We do not intentionally collect or transmit your personal
            vault content to our own servers.
          </p>
        </div>

        <div className="privacy-section">
          <h2>3. Local Storage and Encryption</h2>
          <p>
            Your imported photos, videos, documents, and private notes
            are protected using AES-GCM encryption before being stored
            in the local vault.
          </p>
          <p>
            The App uses encrypted storage and security mechanisms
            to protect your private content.
          </p>
        </div>

        <div className="privacy-section">
          <h2>4. Face ID and Passcode</h2>
          <p>
            The App supports Apple’s Face ID authentication and
            passcode protection.
          </p>
          <ul>
            <li>
              Face ID authentication is handled by Apple’s
              LocalAuthentication framework.
            </li>
            <li>
              The App does not receive or store your Face ID
              biometric data.
            </li>
            <li>
              Your passcode verification information is protected
              using secure Keychain storage.
            </li>
            <li>
              Authentication is used to control access to your
              private vault.
            </li>
          </ul>
        </div>

        <div className="privacy-section">
          <h2>5. Photos, Camera and Files Access</h2>
          <p>
            The App requests access to photos, camera, and files
            only when required for features you choose to use.
          </p>
          <p>
            You remain in control of the content you import into
            your vault. Access permissions can be managed through
            your device settings.
          </p>
        </div>

        <div className="privacy-section">
          <h2>6. Purchases and Subscriptions</h2>
          <p>
            Aetherix Digital Vault may offer paid subscriptions
            or in-app purchases.
          </p>
          <p>
            All App Store purchases and subscription payments are
            processed by Apple through your Apple Account. We do
            not receive or store your complete payment card details.
          </p>
          <p>
            Please refer to Apple’s privacy policy for information
            about payment processing.
          </p>
          <p>
            <a
              href="https://www.apple.com/legal/privacy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Apple’s Privacy Policy
            </a>
          </p>
        </div>

        <div className="privacy-section">
          <h2>7. Data Sharing</h2>
          <p>
            We do not sell, rent, or share your private vault content
            with advertisers or third-party data brokers.
          </p>
          <p>
            The App is designed to keep your vault content on your
            device.
          </p>
        </div>

        <div className="privacy-section">
          <h2>8. Data Retention and Deletion</h2>
          <p>
            Your locally stored vault content remains on your device
            until you delete it or remove the App and its associated
            data.
          </p>
          <p>
            Items moved to Secure Trash may be retained for a limited
            period before permanent deletion, according to the App’s
            retention settings.
          </p>
          <p>
            You are responsible for maintaining any separate copies
            of important files.
          </p>
        </div>

        <div className="privacy-section">
          <h2>9. Data Security</h2>
          <p>We use security measures including:</p>
          <ul>
            <li>AES-GCM encryption.</li>
            <li>Secure Keychain storage.</li>
            <li>Face ID and passcode authentication.</li>
            <li>Encrypted vault metadata.</li>
            <li>Automatic locking and access protection.</li>
          </ul>
          <p>
            No security method can guarantee absolute protection
            in every circumstance.
          </p>
        </div>

        <div className="privacy-section">
          <h2>10. Children’s Privacy</h2>
          <p>
            Aetherix Digital Vault is not designed to knowingly
            collect personal information from children.
          </p>
        </div>

        <div className="privacy-section">
          <h2>11. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy when App features
            or privacy practices change. Updated versions will be
            published on this page with a revised effective date.
          </p>
        </div>

        <div className="privacy-section">
          <h2>12. Contact Us</h2>
          <p>
            For privacy-related questions or support, please contact:
          </p>

          <div className="privacy-contact">
            <h3>Aetherix – Digital Vault</h3>
            <p>
              Website:{" "}
              <a
                href="https://www.aetherixinnovations.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://www.aetherixinnovations.com
              </a>
            </p>
            <p>
              Email: shrinivas@aetherixcloud.com
            </p>
          </div>
        </div>

      </section>
    </div>
  );
}

export default DigitalVaultPrivacyPolicy;
