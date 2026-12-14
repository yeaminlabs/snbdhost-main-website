import { motion } from 'framer-motion';
import { Shield, Wifi, Terminal, Download, ChevronDown, ExternalLink, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

const CURRENT_VERSION = '0.6.1';
const PANEL_URL = 'console.bysnbdhost.top';

const versions = [
  {
    version: '0.6.1',
    date: 'December 2026',
    notes: 'Native telemetry collection, transparent self-identification (--about / --info flags), systemd description and install script now explain the agent clearly.',
  },
  {
    version: '0.6.0',
    date: 'December 2026',
    notes: 'Database management, reverse proxy with automatic HTTPS, managed cron schedules, Docker container management, live log streaming, runtime version installer.',
  },
  {
    version: '0.5.0',
    date: 'October 2026',
    notes: 'SSH key management, multi-VPS support, Docker-based app deployments, container terminal and file manager.',
  },
  {
    version: '0.4.0',
    date: 'October 2026',
    notes: 'OS and hardware reporting, IPv4 detection for imported servers, --version flag.',
  },
  {
    version: '0.1.0',
    date: 'October 2026',
    notes: 'Initial release. Terminal sessions, file browser, basic server management.',
  },
];

export default function Agent() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggle = (id: string) => setOpenSection(openSection === id ? null : id);

  return (
    <div className="bg-[var(--color-bg-dark)] min-h-screen pt-32 pb-20 relative">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[var(--color-brand-red)] opacity-[0.03] blur-[150px] rounded-full" />
      </div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-[var(--color-brand-red)]/10 border border-[var(--color-brand-red)]/20">
              <Terminal className="w-6 h-6 text-[var(--color-brand-red)]" />
            </div>
            <span className="text-sm font-mono text-[var(--color-text-muted)]">v{CURRENT_VERSION}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-3">
            SNBD Host Panel Agent
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed">
            A small background service that connects your VPS to your{' '}
            <a href={`https://${PANEL_URL}`} className="text-[var(--color-brand-red)] hover:underline" target="_blank" rel="noopener noreferrer">SNBD Console</a>{' '}
            for remote management. This page exists so that anyone who finds <code className="bg-[var(--color-bg-surface)] px-1.5 py-0.5 rounded text-sm font-mono">snbd-agent</code> running
            on a server can verify what it is and that it is legitimate.
          </p>
        </motion.div>

        {/* What it is */}
        <motion.section
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[var(--color-brand-red)]" />
            What it is
          </h2>
          <div className="bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-xl p-6 space-y-3 text-[var(--color-text-secondary)] leading-relaxed">
            <p>
              The <strong className="text-white">SNBD Host Panel Agent</strong> (<code className="bg-[var(--color-bg-muted)] px-1.5 py-0.5 rounded text-sm font-mono">snbd-agent</code>)
              is a service published by <a href="https://snbdhost.com" className="text-[var(--color-brand-red)] hover:underline">SNBD Host</a> that
              lets customers manage their VPS through the SNBD Console web panel at{' '}
              <a href={`https://${PANEL_URL}`} className="text-[var(--color-brand-red)] hover:underline" target="_blank" rel="noopener noreferrer">{PANEL_URL}</a>.
            </p>
            <p>
              Through the Console, the customer can: start and stop services, open a terminal, browse and edit files,
              deploy applications, view logs, manage cron jobs, run Docker containers, manage databases, install runtime versions, and configure reverse proxies with automatic HTTPS.
            </p>
            <p>
              The agent is installed <strong className="text-white">only</strong> when the customer
              chooses to connect their server to the Console. It is not bundled with the OS, pre-installed by any provider, or added without the customer's knowledge.
            </p>
          </div>
        </motion.section>

        {/* Root privileges */}
        <motion.section
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[var(--color-brand-red)]" />
            Why it runs as root
          </h2>
          <div className="bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-xl p-6 text-[var(--color-text-secondary)] leading-relaxed space-y-3">
            <p>
              The agent normally runs as <code className="bg-[var(--color-bg-muted)] px-1.5 py-0.5 rounded text-sm font-mono">root</code> because
              the operations the customer requests through the Console — managing systemd services, installing packages,
              managing Docker containers, writing configuration files, opening a root terminal — require elevated privileges.
            </p>
            <p>
              This is by the customer's choice: they installed the agent specifically to manage their server remotely.
              Access to the Console panel should therefore be treated as privileged access to the server.
            </p>
          </div>
        </motion.section>

        {/* Networking */}
        <motion.section
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Wifi className="w-5 h-5 text-[var(--color-brand-red)]" />
            Networking behavior
          </h2>
          <div className="bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-xl p-6 text-[var(--color-text-secondary)] leading-relaxed space-y-3">
            <p>
              The agent initiates a single <strong className="text-white">outbound</strong> WebSocket connection
              to <code className="bg-[var(--color-bg-muted)] px-1.5 py-0.5 rounded text-sm font-mono">wss://{PANEL_URL}/agent</code> (port 443, TLS-encrypted).
            </p>
            <p className="bg-green-500/5 border border-green-500/20 rounded-lg p-4 text-green-300">
              <strong>It does not listen on any port.</strong> It does not accept inbound connections. This is a verifiable technical distinction
              from a typical backdoor or RAT, which typically either listens for inbound connections or beacons to an obscure, undocumented destination.
            </p>
            <p>
              You can confirm this yourself:
            </p>
            <pre className="bg-[var(--color-bg-dark)] border border-[var(--color-border)] rounded-lg p-4 text-sm font-mono overflow-x-auto text-[var(--color-text-primary)]">
{`# Show the agent's network connections (should show only outbound to ${PANEL_URL})
ss -tnp | grep snbd-agent

# Confirm it has no listening sockets
ss -tlnp | grep snbd-agent`}
            </pre>
            <p className="text-sm text-[var(--color-text-muted)]">
              Note: software installed or commands run <em>through</em> the Console (e.g. web servers, databases) will open their own ports. Those are not the agent itself.
            </p>
          </div>
        </motion.section>

        {/* Verification */}
        <motion.section
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Download className="w-5 h-5 text-[var(--color-brand-red)]" />
            Verifying the binary
          </h2>
          <div className="bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-xl p-6 text-[var(--color-text-secondary)] leading-relaxed space-y-4">
            <p>
              Every release includes SHA256 checksums and an Ed25519 signature. To verify the installed binary matches the published release:
            </p>

            <div>
              <h3 className="text-white font-medium mb-2">1. Check the binary's self-identification</h3>
              <pre className="bg-[var(--color-bg-dark)] border border-[var(--color-border)] rounded-lg p-4 text-sm font-mono overflow-x-auto text-[var(--color-text-primary)]">
{`/usr/local/bin/snbd-agent --about`}
              </pre>
              <p className="mt-2 text-sm">
                This prints the publisher, configured panel URL, privilege explanation, and support contact. No secrets are exposed.
              </p>
            </div>

            <div>
              <h3 className="text-white font-medium mb-2">2. Compare checksums</h3>
              <pre className="bg-[var(--color-bg-dark)] border border-[var(--color-border)] rounded-lg p-4 text-sm font-mono overflow-x-auto text-[var(--color-text-primary)]">
{`# Determine your architecture
arch=$(uname -m)
case "$arch" in x86_64) arch=amd64 ;; aarch64) arch=arm64 ;; esac

# Fetch the published checksum for the current release
curl -fsS https://${PANEL_URL}/dl/SHA256SUMS | grep " snbd-agent-linux-$arch$"

# Hash the installed binary
sha256sum /usr/local/bin/snbd-agent`}
              </pre>
              <p className="mt-2 text-sm">
                If the hashes match, the installed binary is an unmodified copy of the published release. An older installed version may legitimately differ from the latest published checksum.
              </p>
            </div>

            <div>
              <h3 className="text-white font-medium mb-2">3. Verify the signature (requires OpenSSL 3+)</h3>
              <pre className="bg-[var(--color-bg-dark)] border border-[var(--color-border)] rounded-lg p-4 text-sm font-mono overflow-x-auto text-[var(--color-text-primary)]">
{`curl -fsS https://${PANEL_URL}/dl/SHA256SUMS -o /tmp/SHA256SUMS
curl -fsS https://${PANEL_URL}/dl/SHA256SUMS.sig -o /tmp/SHA256SUMS.sig
curl -fsS https://${PANEL_URL}/dl/release.pub -o /tmp/release.pub

openssl pkeyutl -verify -pubin -inkey /tmp/release.pub \\
  -rawin -in /tmp/SHA256SUMS -sigfile /tmp/SHA256SUMS.sig`}
              </pre>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                Note: the checksum file, signature, and public key are all served from the same domain. This proves the binary matches what that server publishes, but does not independently prove publisher identity.
                For independent verification, contact <a href="https://snbdhost.com/contact" className="text-[var(--color-brand-red)] hover:underline">SNBD Host support</a> for a trusted key fingerprint.
              </p>
            </div>

            <div>
              <h3 className="text-white font-medium mb-2">4. Inspect the systemd unit</h3>
              <pre className="bg-[var(--color-bg-dark)] border border-[var(--color-border)] rounded-lg p-4 text-sm font-mono overflow-x-auto text-[var(--color-text-primary)]">
{`systemctl cat snbd-agent
systemctl status snbd-agent
journalctl -u snbd-agent --no-pager -n 50`}
              </pre>
            </div>
          </div>
        </motion.section>

        {/* Release History */}
        <motion.section
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4">Release history</h2>
          <div className="space-y-3">
            {versions.map((v) => (
              <button
                key={v.version}
                onClick={() => toggle(v.version)}
                className="w-full text-left bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-xl p-4 hover:border-[var(--color-border-hover)] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-white font-medium">v{v.version}</span>
                    <span className="text-sm text-[var(--color-text-muted)]">{v.date}</span>
                    {v.version === CURRENT_VERSION && (
                      <span className="text-xs bg-[var(--color-brand-red)]/10 text-[var(--color-brand-red)] border border-[var(--color-brand-red)]/20 px-2 py-0.5 rounded-full">
                        latest
                      </span>
                    )}
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--color-text-muted)] transition-transform ${
                      openSection === v.version ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                {openSection === v.version && (
                  <p className="mt-3 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {v.notes}
                  </p>
                )}
              </button>
            ))}
          </div>
        </motion.section>

        {/* Uninstall */}
        <motion.section
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4">Uninstalling</h2>
          <div className="bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-xl p-6 text-[var(--color-text-secondary)] leading-relaxed space-y-3">
            <p>
              The agent can be fully removed from a server at any time. Run these commands as root:
            </p>
            <pre className="bg-[var(--color-bg-dark)] border border-[var(--color-border)] rounded-lg p-4 text-sm font-mono overflow-x-auto text-[var(--color-text-primary)]">
{`# Stop and disable the service
systemctl stop snbd-agent
systemctl disable snbd-agent

# Remove files
rm /etc/systemd/system/snbd-agent.service
rm /usr/local/bin/snbd-agent
rm -rf /etc/snbd

# Clean up systemd
systemctl daemon-reload`}
            </pre>
            <p className="text-sm text-[var(--color-text-muted)]">
              After removal the server will no longer appear as connected in the SNBD Console. Services and applications managed through the Console will continue running but can no longer be controlled remotely.
            </p>
          </div>
        </motion.section>

        {/* Contact */}
        <motion.section
          className="mt-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-xl p-6 text-center">
            <p className="text-[var(--color-text-secondary)] mb-4">
              Questions or concerns about the SNBD Host Panel Agent?
            </p>
            <a
              href="https://snbdhost.com/contact"
              className="inline-flex items-center gap-2 bg-[var(--color-brand-red)] hover:bg-[var(--color-brand-dark-red)] text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
            >
              Contact SNBD Host
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
