import LevelChat from '@/components/ui/LevelChat';

/** level: a three-question chat with reply buttons that suggests a group */
export default function Level() {
  return (
    <section id="level" data-8b-section="level">
      <div className="l-wrap le__grid">
        <div className="le__head">
          <h2 className="m-heading" data-8b-motion="lines" data-8b-enter="90%"><span className="m-heading__line">Not sure</span> <span className="m-heading__line m-heading__accent">where to start?</span></h2>
          <p className="m-lead">Three small questions. Answer honestly; nobody is listening. Or skip them and come to a free trial: we place everyone in ten minutes.</p>
        </div>
        <LevelChat />
      </div>
    </section>
  );
}
