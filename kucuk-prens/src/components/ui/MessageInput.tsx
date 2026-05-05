interface Props {
  onOpen?: () => void;
}

export default function MessageInput({ onOpen }: Props) {
  return (
    <div className="msg-area">
      <button
        className="msg-box msg-box--img"
        onClick={onOpen}
        aria-label="Kalp gönder"
        type="button"
      >
        <img
          src="/assets/ui/landing_message_bar.png"
          alt="Sen de beni seviyorsan kalp koy"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          draggable={false}
        />
      </button>
    </div>
  );
}
