type Labels = Record<string, string>;
type LabelProps = { x: number; y: number; width: number; height: number; text: string; fill: string; size: number; maskPath?: string };
function Label({ x, y, width, height, text, fill, size, maskPath }: LabelProps) {
  return <>{maskPath ? <path d={maskPath} fill={fill} /> : <rect x={x} y={y} width={width} height={height} fill={fill} />}
    <foreignObject x={x + 3} y={y + 2} width={width - 6} height={height - 4}>
      <div style={{ height: '100%', colorScheme: 'only light', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', font: `700 ${size}px/1.1 sans-serif`, color: '#192b30', overflow: 'hidden' }}>{text}</div>
    </foreignObject></>;
}
export default function SceneArt({ index, frame, art }: { index: number; frame: number; art?: Labels }) {
  if (!art || ![1, 2, 3, 4, 5, 7].includes(index)) return null;
  const panorama = index === 3 || index === 7;
  const pair = index === 2 || index === 4;
  const width = 1920 / (panorama ? 1.9 : pair ? 2.1 : 3.15);
  const height = width * (panorama ? 560 / 640 : pair ? 500 / 640 : 720 / 640);
  const x = (1920 - width) * (panorama ? frame : (3 + frame * (pair ? 94 : 47)) / 100);
  const y = (1080 - height) * (panorama ? 1 : pair ? 0.95 : index === 1 ? 0.94 : 0.82);
  return <svg aria-hidden="true" viewBox={`${x} ${y} ${width} ${height}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', colorScheme: 'only light', pointerEvents: 'none' }}>
    {index === 1 && frame === 0 && <Label x={470} y={676} width={114} height={47} text={art.candidate} fill="#f5f4e6" size={16} />}
    {index === 1 && frame === 1 && <Label x={1023} y={741} width={88} height={53} text={art.ballot} fill="#f4f2dd" size={16} />}
    {index === 1 && frame === 2 && <Label x={1598} y={686} width={53} height={37} text={art.rep} fill="#f5d777" size={10} />}
    {index === 2 && frame === 0 && <Label x={326} y={415} width={310} height={78} text={art.community} fill="#fdf9e9" size={25} />}
    {index === 2 && frame === 1 && <Label x={1612} y={394} width={210} height={30} text={art.plan} fill="#f9f7ee" size={15} />}
    {index === 3 && frame === 0 && <>
      <Label x={235} y={448} width={138} height={37} text={art.roadFix} fill="#f9f7e9" size={19} />
      <Label x={447} y={367} width={188} height={35} text={art.water} fill="#f9f7e9" size={18} />
      <Label x={674} y={457} width={171} height={38} text={art.streetlights} fill="#f9f7e9" size={18} />
    </>}
    {index === 3 && frame === 1 && <>
      <Label x={1215} y={399} width={135} height={34} text={art.resolved} fill="#f9f7e9" size={19} />
      <Label x={1553} y={634} width={55} height={38} text={art.rep} fill="#f5d777" size={10} />
    </>}

    {index === 4 && frame === 0 && <>
      <Label x={588} y={497} width={79} height={68} text={art.option1} fill="#f4f5ee" size={8} />
      <Label x={687} y={497} width={80} height={68} text={art.option2} fill="#f4f5ee" size={8} />
      <Label x={790} y={497} width={81} height={68} text={art.option3} fill="#f4f5ee" size={8} />
      <Label x={483} y={552} width={73} height={65} text={art.option1} fill="#f6f5eb" size={8} />
      <g transform="rotate(-13 500 818)"><Label x={420} y={792} width={160} height={48} text={art.options} fill="#f8f4e9" size={16} /></g>
    </>}
    {index === 4 && frame === 1 && <>
      <Label x={1300} y={422} width={260} height={73} text={art.pollBanner} fill="#fdf9e9" size={23} />
      <Label x={1516} y={547} width={77} height={48} text={art.verdict} fill="#f7f6e9" size={12} />
      <Label x={1497} y={656} width={75} height={22} text={art.option3short} fill="#f7f6e9" size={11} />
      <Label x={1491} y={812} width={77} height={24} text={art.wardPoll} fill="#dcefeb" size={10} />
      <Label x={1491} y={860} width={77} height={49} text={art.selected1} fill="#edf6ee" size={9} />
    </>}

    {index === 5 && frame === 0 && <Label x={548} y={664} width={68} height={45} text={art.repairs} fill="#f9f6e8" size={10} />}
    {index === 5 && frame === 1 && <>
      <rect x={887} y={477} width={18} height={17} fill="#f6f7f1" />
      <rect x={1107} y={495} width={18} height={17} fill="#f6f7f1" />
      <g transform="rotate(-15 844 510)"><Label x={785} y={487} width={112} height={46} text={art.roadDone} fill="#f6f7f1" size={13} /></g>
      <g transform="rotate(15 1058 505)"><Label x={998} y={483} width={112} height={44} text={art.lightsWorking} fill="#f6f7f1" size={12} /></g>
      <g transform="rotate(-12 1095 638)"><Label x={1058} y={625} width={74} height={25} text={art.live} fill="#f6f7f1" size={10} /></g>
      <g transform="rotate(-12 1045 827)"><Label x={1005} y={814} width={80} height={26} text={art.live} fill="#f6f7f1" size={10} /></g>
    </>}
    {index === 5 && frame === 2 && <>
      <Label x={1442} y={430} width={330} height={49} text={art.reportBanner} fill="#fdf9e9" size={22} maskPath="M 1440 416 Q 1607 442 1774 416 L 1774 483 Q 1607 503 1440 483 Z" />
      <Label x={1586} y={555} width={114} height={150} text={art.report} fill="#faf8ee" size={10} maskPath="M 1585 553 L 1710 553 L 1700 708 L 1575 708 Z" />
    </>}

    {index === 7 && frame === 0 && <>
      <g transform="rotate(5 196 420)"><Label x={55} y={402} width={285} height={36} text={art.hotel} fill="#eadcc2" size={15} /></g>
      <g transform="rotate(5 666 490)"><Label x={603} y={474} width={126} height={31} text={art.inn} fill="#e8d8bb" size={13} /></g>
    </>}
    {index === 7 && frame === 1 && <>
      <Label x={1370} y={590} width={92} height={42} text={art.welcome} fill="#f6f6e7" size={11} />
      <Label x={1391} y={635} width={57} height={26} text={art.garden} fill="#f6f6e7" size={9} />
    </>}
  </svg>;
}
