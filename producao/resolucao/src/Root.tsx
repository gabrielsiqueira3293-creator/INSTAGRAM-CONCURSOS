import React from 'react';
import {Composition, Still} from 'remotion';
import {Video, Cover} from './Video';
import score from '../roteiro.json';
import {GraphicVideo, GraphicCover} from './GraphicVideo';

export const Root: React.FC = () => <>
  <Composition id="Festa-Grafica" component={GraphicVideo} width={1080} height={1920} fps={30} durationInFrames={score.duracao_s*30} />
  <Still id="Capa-Grafica" component={GraphicCover} width={1080} height={1920} />
  <Composition id="Festa-Questao26" component={Video} width={1080} height={1920} fps={30} durationInFrames={score.duracao_s*30} defaultProps={{variant:'A',hookOnly:false}} />
  <Composition id="Gancho-B" component={Video} width={1080} height={1920} fps={30} durationInFrames={90} defaultProps={{variant:'B',hookOnly:true}} />
  <Composition id="Gancho-C" component={Video} width={1080} height={1920} fps={30} durationInFrames={90} defaultProps={{variant:'C',hookOnly:true}} />
  <Still id="Capa-Questao26" component={Cover} width={1080} height={1920} />
</>;
