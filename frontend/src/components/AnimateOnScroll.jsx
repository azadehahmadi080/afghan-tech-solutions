import { useInView } from '../hooks/useInView';
import './AnimateOnScroll.css';

function AnimateOnScroll({
  children,
  className = '',
  animation = 'fade-up',
  delay = 0,
  as: Tag = 'div',
}) {
  const [ref, inView] = useInView({ threshold: 0.12, triggerOnce: true });

  return (
    <Tag
      ref={ref}
      className={`aos ${animation} ${inView ? 'aos-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

export default AnimateOnScroll;
