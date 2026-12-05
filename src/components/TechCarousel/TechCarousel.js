import React, { useState } from 'react';
import './TechCarousel.css';

import ReactMark from '../../assets/icons/skills/react.svg';
import TypeScriptMark from '../../assets/icons/skills/typescript.svg';
import JavaScriptMark from '../../assets/icons/skills/javascript.svg';
import NextJsMark from '../../assets/icons/nextjs.svg';
import AstroMark from '../../assets/icons/skills/astro.svg';
import HtmlMark from '../../assets/icons/html.svg';
import ViteMark from '../../assets/icons/vite.svg';
import UnityMark from '../../assets/icons/unity.svg';
import CSharpMark from '../../assets/icons/csharp.svg';
import RobloxStudioMark from '../../assets/icons/skills/robloxstudio.svg';
import LuaMark from '../../assets/icons/skills/lua.svg';
import RojoMark from '../../assets/icons/skills/rojo.png';
import PythonMark from '../../assets/icons/python.svg';
import CppMark from '../../assets/icons/cplusplus.svg';
import SqlMark from '../../assets/icons/sql.svg';
import JavaMark from '../../assets/icons/java.svg';
import RMark from '../../assets/icons/r.svg';
import RubyMark from '../../assets/icons/skills/ruby.svg';
import NodeJsMark from '../../assets/icons/nodejs.svg';
import FastApiMark from '../../assets/icons/skills/fastapi.svg';
import FlaskMark from '../../assets/icons/flask.svg';
import SpringBootMark from '../../assets/icons/skills/springboot.svg';
import DockerMark from '../../assets/icons/skills/docker.svg';
import AwsMark from '../../assets/icons/skills/aws.svg';
import AwsLambdaMark from '../../assets/icons/skills/awslambda.svg';
import RedisMark from '../../assets/icons/skills/redis.svg';
import MySqlMark from '../../assets/icons/mysql.svg';
import LinuxMark from '../../assets/icons/skills/linux.svg';
import GitMark from '../../assets/icons/git.svg';
import JenkinsMark from '../../assets/icons/skills/jenkins.svg';
import PlaywrightMark from '../../assets/icons/skills/playwright.svg';
import CMakeMark from '../../assets/icons/skills/cmake.svg';
import BoostMark from '../../assets/icons/skills/boost.svg';
import PyTorchMark from '../../assets/icons/skills/pytorch.svg';
import HuggingFaceMark from '../../assets/icons/skills/huggingface.svg';
import LightGbmMark from '../../assets/icons/skills/lightgbm.svg';
import ScikitLearnMark from '../../assets/icons/skills/scikitlearn.svg';
import NumPyMark from '../../assets/icons/skills/numpy.svg';
import PandasMark from '../../assets/icons/skills/pandas.svg';
import SciPyMark from '../../assets/icons/skills/scipy.svg';
import OptunaMark from '../../assets/icons/skills/optuna.svg';
import NvidiaMark from '../../assets/icons/skills/nvidia.svg';
import VllmMark from '../../assets/icons/skills/vllm.svg';
import JupyterMark from '../../assets/icons/skills/jupyter.svg';
import TrlMark from '../../assets/icons/skills/trl.png';
import McpMark from '../../assets/icons/skills/modelcontextprotocol.svg';

import TransformersMark from '../../assets/icons/skills/concepts/transformers.svg';
import PeftMark from '../../assets/icons/skills/concepts/peft.svg';
import LoRaMark from '../../assets/icons/skills/concepts/lora.svg';
import SftMark from '../../assets/icons/skills/concepts/sft.svg';
import GrpoMark from '../../assets/icons/skills/concepts/grpo.svg';
import RlvrMark from '../../assets/icons/skills/concepts/rlvr.svg';
import LlmEvaluationMark from '../../assets/icons/skills/concepts/llm-evaluation.svg';
import ToolCallingMark from '../../assets/icons/skills/concepts/tool-calling.svg';
import ConstrainedDecodingMark from '../../assets/icons/skills/concepts/constrained-decoding.svg';
import RiptableMark from '../../assets/icons/skills/concepts/riptable.svg';

const rows = [
  {
    id: 'frontend',
    label: 'Frontend and game tools',
    duration: '50s',
    skills: [
      { name: 'React', icon: ReactMark },
      { name: 'TypeScript', icon: TypeScriptMark },
      { name: 'JavaScript', icon: JavaScriptMark },
      { name: 'Next.js', icon: NextJsMark },
      { name: 'Astro', icon: AstroMark },
      { name: 'HTML', icon: HtmlMark },
      { name: 'Vite', icon: ViteMark },
      { name: 'Unity', icon: UnityMark },
      { name: 'C#', icon: CSharpMark },
      { name: 'Roblox Studio', icon: RobloxStudioMark },
      { name: 'Lua', icon: LuaMark },
      { name: 'Rojo', icon: RojoMark },
    ],
  },
  {
    id: 'systems',
    label: 'Languages and infrastructure',
    duration: '55s',
    reverse: true,
    skills: [
      { name: 'Python', icon: PythonMark },
      { name: 'C++', icon: CppMark },
      { name: 'SQL', icon: SqlMark },
      { name: 'Java', icon: JavaMark },
      { name: 'R', icon: RMark },
      { name: 'Ruby', icon: RubyMark },
      { name: 'Node.js', icon: NodeJsMark },
      { name: 'FastAPI', icon: FastApiMark },
      { name: 'Flask', icon: FlaskMark },
      { name: 'Spring Boot', icon: SpringBootMark },
      { name: 'Docker', icon: DockerMark },
      { name: 'AWS', icon: AwsMark },
      { name: 'AWS Lambda', icon: AwsLambdaMark },
      { name: 'Redis', icon: RedisMark },
      { name: 'MySQL', icon: MySqlMark },
      { name: 'Linux', icon: LinuxMark },
      { name: 'Git', icon: GitMark },
      { name: 'Jenkins', icon: JenkinsMark },
      { name: 'Playwright', icon: PlaywrightMark },
      { name: 'CMake', icon: CMakeMark },
      { name: 'Boost', icon: BoostMark },
    ],
  },
  {
    id: 'ml',
    label: 'Machine learning and LLM tools',
    duration: '117s',
    skills: [
      { name: 'PyTorch', icon: PyTorchMark },
      { name: 'Hugging Face', icon: HuggingFaceMark },
      { name: 'Transformers', icon: TransformersMark },
      { name: 'LightGBM', icon: LightGbmMark },
      { name: 'scikit-learn', icon: ScikitLearnMark },
      { name: 'NumPy', icon: NumPyMark },
      { name: 'pandas', icon: PandasMark },
      { name: 'SciPy', icon: SciPyMark },
      { name: 'Optuna', icon: OptunaMark },
      { name: 'CUDA', icon: NvidiaMark },
      { name: 'vLLM', icon: VllmMark },
      { name: 'Jupyter', icon: JupyterMark },
      { name: 'TRL', icon: TrlMark },
      { name: 'PEFT', icon: PeftMark },
      { name: 'LoRA', icon: LoRaMark },
      { name: 'SFT', icon: SftMark },
      { name: 'GRPO', icon: GrpoMark },
      { name: 'RLVR', icon: RlvrMark },
      { name: 'LLM Evaluation', icon: LlmEvaluationMark },
      { name: 'Tool Calling', icon: ToolCallingMark },
      { name: 'Constrained Decoding', icon: ConstrainedDecodingMark },
      { name: 'MCP', icon: McpMark },
      { name: 'Riptable', icon: RiptableMark },
    ],
  },
];

function SkillList({ skills, copy = false }) {
  return (
    <ul
      className={copy ? 'tech-carousel-list tech-carousel-copy' : 'tech-carousel-list'}
      aria-hidden={copy || undefined}
    >
      {skills.map(({ name, icon }) => (
        <li className="tech-item" key={name}>
          <img className="tech-mark" src={icon} alt="" width="40" height="40" draggable="false" />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

function TechCarousel() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="tech-carousel" role="group" aria-label="What I work with">
      {rows.map(({ id, label, duration, reverse, skills }) => (
        <div className="tech-carousel-window" role="group" aria-label={label} key={id}>
          <div
            className={paused ? 'tech-carousel-track is-paused' : 'tech-carousel-track'}
            style={{ animationDuration: duration, animationDirection: reverse ? 'reverse' : 'normal' }}
          >
            <SkillList skills={skills} />
            <SkillList skills={skills} copy />
          </div>
        </div>
      ))}
      <button className="tech-carousel-toggle" type="button" onClick={() => setPaused(value => !value)}>
        {paused ? 'Resume scrolling' : 'Pause scrolling'}
      </button>
    </div>
  );
}

export default TechCarousel;
