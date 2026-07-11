// Six curated example prompts with matching emoji icons
const EXAMPLES = [
  { icon: "🚀", text: "Astronaut walking on Mars" },
  { icon: "🏰", text: "Fantasy castle above the clouds" },
  { icon: "🌆", text: "Cyberpunk city at night" },
  { icon: "🐼", text: "Cute panda reading a book" },
  { icon: "🌸", text: "Cherry blossom street in Japan" },
  { icon: "🐉", text: "Dragon flying over snowy mountains" },
];

const ExamplePrompts = ({ onSelect }) => {
  return (
    <div className="examples-section">
      <p className="section-label">Try an example</p>
      <div className="examples-grid">
        {EXAMPLES.map((example, index) => (
          <button
            key={index}
            className="example-card"
            onClick={() => onSelect(example.text)}
            title={`Use prompt: "${example.text}"`}
          >
            <span className="example-icon">{example.icon}</span>
            <span className="example-text">{example.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExamplePrompts;
