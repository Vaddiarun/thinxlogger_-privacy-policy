import React from 'react'

function App() {
  const handlePrint = () => {
    window.print();
  };

  const navItems = [
    { id: '1', label: '1. Information We Collect' },
    { id: '2', label: '2. How We Use Data' },
    { id: '3', label: '3. Storage & Security' },
    { id: '4', label: '4. Data Sharing' },
    { id: '5', label: '5. Your Rights' },
    { id: '6', label: '6. Permissions' },
    { id: '7', label: '7. Contact Us' }
  ];

  return (
    <div className="app-wrapper">
      <aside className="sidebar">
        <h2>Contents</h2>
        <nav>
          <ul>
            {navItems.map(item => (
              <li key={item.id}>
                <a href={`#section-${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        <article className="policy-card">
          <header>
            <h1>Privacy Policy for ThinxLogger</h1>
            <div className="meta-info">
              <span>Effective Date: April 20, 2026</span>
              <button className="print-button" onClick={handlePrint}>Print Policy</button>
            </div>
          </header>

          <p>This Privacy Policy describes how GND Solutions ("the Company", "we", "us", or "our") collects, uses, and discloses your information when you use the ThinxLogger mobile application (the "Service").</p>

          <section id="section-1">
            <h2>1. Information Collection</h2>
            <p>We collect information to provide better services to all our users. The types of information we collect include:</p>
            
            <h3>1.1 Personal Data</h3>
            <ul>
              <li><strong>Account Information:</strong> Full name, email address, username, and encrypted passwords.</li>
              <li><strong>Profile Metadata:</strong> Customer profiles and associated configuration settings.</li>
            </ul>

            <h3>1.2 Technical & Peripheral Data</h3>
            <ul>
              <li><strong>Camera Access:</strong> Used exclusively for QR code recognition to pair hardware devices. No imagery is recorded or stored.</li>
              <li><strong>Bluetooth Usage:</strong> Utilized for secure communication with ThinxLogger BLE sensor hardware.</li>
              <li><strong>Location Data:</strong> Required for BLE discovery and optional trip mapping. We do not track background location.</li>
            </ul>
          </section>

          <section id="section-2">
            <h2>2. Purpose of Processing</h2>
            <p>The collected data is processed for the following essential business purposes:</p>
            <ul>
              <li>Authentication and access control.</li>
              <li>Operational synchronization with IoT hardware.</li>
              <li>Generation of compliance reports for cold chain management.</li>
              <li>Internal service optimization and troubleshooting.</li>
            </ul>
          </section>

          <section id="section-3">
            <h2>3. Data Protection & Security</h2>
            <p>We implement industry-standard administrative, technical, and physical safeguards to protect the confidentiality and integrity of your data.</p>
            <ul>
              <li>End-to-end encryption for all data in transit (TLS 1.2+).</li>
              <li>Secured local storage (MMKV) for sensitive session tokens.</li>
              <li>Strict access controls within our cloud infrastructure.</li>
            </ul>
          </section>

          <section id="section-4">
            <h2>4. Third-Party Disclosures</h2>
            <p>GND Solutions does not sell or lease personal data to third parties. Data is shared only under the following conditions:</p>
            <ul>
              <li><strong>Infrastructure Partners:</strong> Google Maps for geospatial visualization.</li>
              <li><strong>Organization Admins:</strong> Data may be accessible to your designated enterprise administrators.</li>
              <li><strong>Legal Obligation:</strong> When required to comply with statutory legal processes.</li>
            </ul>
          </section>

          <section id="section-5">
            <h2>5. User Rights & Data Governance</h2>
            <p>Under applicable data protection laws, you retain specific rights regarding your information:</p>
            <ul>
              <li><strong>Right to Access:</strong> Request a full audit of your personal data.</li>
              <li><strong>Right to Erasure:</strong> Request permanent deletion of your account (processed within 30 days).</li>
              <li><strong>Data Portability:</strong> Export trip records via standardized PDF reporting.</li>
            </ul>
          </section>

          <section id="section-6">
            <h2>6. Permissions Registry</h2>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>System Permission</th>
                    <th>Functional Purpose</th>
                    <th>Access Logic</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Camera</strong></td>
                    <td>QR Scanning</td>
                    <td>On-demand only. No storage.</td>
                  </tr>
                  <tr>
                    <td><strong>Bluetooth</strong></td>
                    <td>BLE Communication</td>
                    <td>Active during device sync.</td>
                  </tr>
                  <tr>
                    <td><strong>Location</strong></td>
                    <td>Scanning & Mapping</td>
                    <td>System requirement for BLE.</td>
                  </tr>
                  <tr>
                    <td><strong>Internet</strong></td>
                    <td>Cloud Services</td>
                    <td>Syncing and Authentication.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="section-7" className="contact-highlight">
            <h2>7. Contact Information</h2>
            <p>For inquiries regarding this policy or to exercise your privacy rights, please contact our Data Protection Officer:</p>
            <p>
              <strong>GND Solutions</strong><br />
              <strong>Email:</strong> <a href="mailto:support@gndsolutions.in">support@gndsolutions.in</a><br />
              <strong>Website:</strong> <a href="https://www.gndsolutions.in" target="_blank" rel="noopener noreferrer">www.gndsolutions.in</a>
            </p>
          </section>

          <footer style={{ marginTop: '4rem', color: '#718096', fontSize: '0.875rem' }}>
            <p>© 2026 GND Solutions. Document ID: TL-PP-2026-001. All rights reserved.</p>
          </footer>
        </article>
      </main>
    </div>
  )
}

export default App
