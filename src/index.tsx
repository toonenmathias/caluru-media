import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Huevo3D} from './Huevo3D';
import {Estilos} from './Estilos';
import {Carne3D, DUR} from './Carne3D';
import {Belleza, Estilos3D} from './Estilos3D';
import {Real} from './Real';
registerRoot(() => <><Composition id="Huevo3D" component={Huevo3D} width={1080} height={1920} fps={30} durationInFrames={156} /><Composition id="Estilos" component={Estilos} width={1080} height={1920} fps={30} durationInFrames={15} /><Composition id="Carne3D" component={Carne3D} width={1080} height={1920} fps={30} durationInFrames={DUR * 30} /><Composition id="Estilos3D" component={Estilos3D} width={1080} height={1920} fps={30} durationInFrames={15} /><Composition id="Belleza" component={Belleza} width={1080} height={1920} fps={30} durationInFrames={4} /><Composition id="Real" component={Real} width={1080} height={1920} fps={30} durationInFrames={4} defaultProps={{spp: 48, k: 0.4}} /></>);
