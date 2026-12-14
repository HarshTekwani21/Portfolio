import { motion } from 'framer-motion'
import {
  SiPython, SiLangchain, SiFastapi, SiHuggingface, SiReact, SiNodedotjs,
  SiJavascript, SiDjango, SiFlask, SiOpencv, SiPandas, SiScikitlearn,
  SiDocker, SiTensorflow,
} from 'react-icons/si'
import { FaGem, FaDatabase, FaMicrosoft } from 'react-icons/fa'

const groups = [
  {
    title: 'AI & Generative AI',
    desc: 'LLM pipelines, agents, finetuning, and classical ML.',
    skills: [
      { name: 'Python', icon: <SiPython /> },
      { name: 'LangChain', icon: <SiLangchain /> },
      { name: 'HuggingFace', icon: <SiHuggingface /> },
      { name: 'Gemini', icon: <FaGem /> },
      { name: 'TensorFlow', icon: <SiTensorflow /> },
      { name: 'Scikit-Learn', icon: <SiScikitlearn /> },
      { name: 'OpenCV', icon: <SiOpencv /> },
    ],
  },
  {
    title: 'Backend & Data',
    desc: 'APIs, services, and data handling for AI workloads.',
    skills: [
      { name: 'FastAPI', icon: <SiFastapi /> },
      { name: 'Django', icon: <SiDjango /> },
      { name: 'Flask', icon: <SiFlask /> },
      { name: 'SQL', icon: <FaDatabase /> },
      { name: 'Pandas', icon: <SiPandas /> },
      { name: 'NumPy', icon: <FaDatabase /> },
    ],
  },
  {
    title: 'Web & Cloud',
    desc: 'Interfaces and deployment targets for production ML.',
    skills: [
      { name: 'React', icon: <SiReact /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'Node.js', icon: <SiNodedotjs /> },
      { name: 'Docker', icon: <SiDocker /> },
      { name: 'Azure', icon: <FaMicrosoft /> },
    ],
  },
]

const ease = [0.22, 1, 0.36, 1]

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 scroll-mt-20 border-t border-[var(--line)]">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="mb-14 max-w-2xl"
        >
          <p className="eyebrow mb-4">Toolkit</p>
          <h2 className="section-title mb-4">Technical skills</h2>
          <p className="section-lead">
            The stack I use to design, build, and deploy production AI — organised
            by where it sits in the pipeline.
          </p>
        </motion.div>

        <div className="space-y-6">
          {groups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: gi * 0.08, ease }}
              className="tile p-6 sm:p-7 grid sm:grid-cols-[220px_1fr] gap-5 sm:gap-8 items-start"
            >
              <div>
                <h3 className="font-display text-base font-semibold text-[var(--text)] mb-1.5">
                  {group.title}
                </h3>
                <p className="text-[13px] text-[var(--muted)] leading-relaxed">{group.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[var(--line)] bg-[var(--bg)] text-sm text-[var(--muted-2)] hover:border-[var(--line-strong)] hover:text-[var(--text)] transition-colors"
                  >
                    <span className="text-base text-[var(--muted-2)]">{skill.icon}</span>
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
