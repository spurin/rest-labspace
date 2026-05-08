interface Props {
  onClose: () => void;
}

export function WelcomeModal({ onClose }: Props) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>

        <h1>👋 Welcome to REST Labspace</h1>
        <p className="modal-lead">
          A hands-on playground for getting comfortable with <strong>REST APIs</strong>.
          Follow the lessons in the tutorial pane on the left, run the curls
          they give you from any terminal, and watch this character react.
        </p>

        <h2>The two halves of the lab</h2>
        <ul className="verbs">
          <li>📚 <strong>Tutorial pane</strong> - Your guided walkthrough of <code>GET</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code> and <code>POST</code>, with copy-paste curl examples.</li>
          <li>🎭 <strong>This Character Lab</strong> - The live mirror. Any API call shows up here within a few hundred milliseconds, no matter where you ran it from.</li>
        </ul>

        <div className="callout">
          <strong>👉 There's a hidden side pane on this page.</strong>{" "}
          Click the small <code>›</code> tab on the left edge of the Character
          Lab to slide it open. Inside you'll find a clickable cheat-sheet for
          every endpoint - dropdowns for hair, accessories, clothing, multi-field
          PATCH presets (Pop star, Pirate, Doctor…), and a live curl preview
          of whatever you're about to send. Hit <code>‹</code> to collapse it
          again whenever you want the full character back.
        </div>

        <h2>Why APIs matter</h2>
        <p>
          An <em>API</em> (Application Programming Interface) is a contract between
          two pieces of software. <strong>REST</strong> is the style most of the
          modern web is built on - your banking app, your social feeds, the lights
          in a smart home - all talk to their servers using REST. If you can read
          and write resources over HTTP, you can build (or integrate with) almost
          anything online.
        </p>

        <h2>The verbs you'll meet</h2>
        <ul className="verbs">
          <li><span className="method GET">GET</span> <strong>read</strong> something. Safe - never changes state.</li>
          <li><span className="method PUT">PUT</span> <strong>replace</strong> a resource entirely with what you send.</li>
          <li><span className="method PATCH">PATCH</span> <strong>partially update</strong> - change a few fields, leave the rest alone.</li>
          <li><span className="method DELETE">DELETE</span> <strong>remove or reset</strong> something.</li>
          <li><span className="method POST">POST</span> <strong>trigger an action</strong> that isn't a clean read or replace (like firing a wink).</li>
        </ul>

        <h2>Try it from the terminal</h2>
        <p>
          Open the terminal in your Labspace workspace and run any of the
          curls from the lessons. For example:
        </p>
        <pre>
{`curl -X PATCH http://localhost:8000/api/character \\
  -H 'Content-Type: application/json' \\
  -d '{"hair":{"color":"pink","style":"afro"}}'`}
        </pre>
        <p>
          The character on this page reacts within a few hundred milliseconds.
          Mix and match. Send weird bodies and read the error responses.
        </p>

        <h2>Have fun!</h2>
        <p>
          Every Big Heads option is mapped to a field, so you can change skin
          tone, eyes, eyebrows, mouth, lip colour, hair, accessories, clothing,
          even fire transient eye animations - all from REST.
        </p>

        <div className="modal-actions">
          <button className="modal-primary" onClick={onClose}>Got it - let's go</button>
        </div>
        <div className="modal-credit">By James Spurin</div>
      </div>
    </div>
  );
}
