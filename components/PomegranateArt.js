// ============================================================================
// Original, self-drawn pomegranate illustration used in the hero section.
// Built as plain SVG shapes (no external image/photo) so it stays crisp,
// on-brand, and unambiguously a pomegranate rather than a generic red fruit.
// ============================================================================

export default function PomegranateArt({ className }) {
  return (
    <svg
      viewBox="0 0 440 440"
      className={className}
      role="img"
      aria-label="Illustration of a whole and a halved pomegranate"
    >
      <defs>
        <radialGradient id="pg-fruit-body" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#e0546a" />
          <stop offset="45%" stopColor="#c0273f" />
          <stop offset="100%" stopColor="#7f1c2e" />
        </radialGradient>
        <linearGradient id="pg-leaf-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4cae6b" />
          <stop offset="100%" stopColor="#1c5c37" />
        </linearGradient>
        <linearGradient id="pg-leaf-b" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#2f9155" />
          <stop offset="100%" stopColor="#123f26" />
        </linearGradient>
        <radialGradient id="pg-rind-ring" cx="50%" cy="50%" r="50%">
          <stop offset="78%" stopColor="#8a2036" />
          <stop offset="100%" stopColor="#5c1524" />
        </radialGradient>
      </defs>

      {/* Leaves behind the whole fruit */}
      <path d="M108 96C86 78 78 50 84 24c26 4 46 22 54 46 5 16 2 30-8 40-14-2-24-7-22-14Z" fill="url(#pg-leaf-a)" />
      <path d="M108 96c4-16 18-27 34-30" stroke="#0f3320" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" fill="none" />
      <path d="M176 78c10-24 32-38 58-40 2 26-10 50-32 62-14 8-28 6-34-4-2-8 2-14 8-18Z" fill="url(#pg-leaf-b)" />
      <path d="M176 78c14-10 30-14 46-12" stroke="#0f3320" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" fill="none" />

      {/* Whole pomegranate */}
      <g>
        <path
          d="M150 196c-10-14-26-18-38-8-4-16 4-32 20-38 4-14 18-24 34-24s30 10 34 24c16 6 24 22 20 38-12-10-28-6-38 8-8-6-24-6-32 0Z"
          fill="#6f4a2a"
        />
        <path
          d="M78 205c0-42 33-76 74-76s74 34 74 76-33 92-74 92-74-50-74-92Z"
          fill="url(#pg-fruit-body)"
        />
        <path d="M110 148c-10 20-14 40-12 60" stroke="#5c1524" strokeWidth="2" opacity="0.35" fill="none" strokeLinecap="round" />
        <path d="M152 138c-6 30-6 80 4 140" stroke="#5c1524" strokeWidth="2" opacity="0.3" fill="none" strokeLinecap="round" />
        <path d="M192 150c9 22 12 46 8 68" stroke="#5c1524" strokeWidth="2" opacity="0.3" fill="none" strokeLinecap="round" />
        <ellipse cx="122" cy="172" rx="26" ry="18" fill="#ffffff" opacity="0.16" />
        <circle cx="98" cy="230" r="2.6" fill="#5c1524" opacity="0.3" />
        <circle cx="176" cy="255" r="2.2" fill="#5c1524" opacity="0.28" />
        <circle cx="140" cy="270" r="2" fill="#5c1524" opacity="0.25" />
        <circle cx="185" cy="200" r="2.3" fill="#5c1524" opacity="0.3" />
      </g>

      {/* Halved pomegranate showing seeds */}
      <g>
        <circle cx="300" cy="300" r="97" fill="url(#pg-rind-ring)" />
        <circle cx="300" cy="300" r="82" fill="#fbeee0" />
        <g stroke="#f3ddc4" strokeWidth="3" opacity="0.9">
          <path d="M300 300 300 220" fill="none" />
          <path d="M300 300 368 262" fill="none" />
          <path d="M300 300 368 340" fill="none" />
          <path d="M300 300 300 382" fill="none" />
          <path d="M300 300 232 340" fill="none" />
          <path d="M300 300 232 262" fill="none" />
        </g>
        <g>
          <circle cx="286.3" cy="327.4" r="5.8" fill="#d63a52"/>
          <circle cx="284.5" cy="325.3" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="351.8" cy="325.4" r="5.3" fill="#b8253f"/>
          <circle cx="350.1" cy="323.5" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="350.5" cy="312.1" r="4.7" fill="#c0273f"/>
          <circle cx="348.9" cy="310.5" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="312.9" cy="275.4" r="5.0" fill="#d63a52"/>
          <circle cx="311.3" cy="273.7" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="246.6" cy="244.9" r="5.6" fill="#8f1a2d"/>
          <circle cx="244.8" cy="243.0" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="238.0" cy="347.1" r="4.7" fill="#8f1a2d"/>
          <circle cx="236.5" cy="345.4" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="326.7" cy="267.1" r="4.9" fill="#d63a52"/>
          <circle cx="325.2" cy="265.4" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="332.3" cy="329.5" r="6.1" fill="#b8253f"/>
          <circle cx="330.4" cy="327.4" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="325.3" cy="354.5" r="5.8" fill="#8f1a2d"/>
          <circle cx="323.5" cy="352.5" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="259.4" cy="341.9" r="4.7" fill="#b8253f"/>
          <circle cx="257.9" cy="340.3" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="333.3" cy="313.1" r="5.8" fill="#c0273f"/>
          <circle cx="331.4" cy="311.0" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="260.3" cy="319.4" r="5.7" fill="#a81f36"/>
          <circle cx="258.5" cy="317.4" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="318.1" cy="236.7" r="5.0" fill="#8f1a2d"/>
          <circle cx="316.5" cy="234.9" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="249.0" cy="274.3" r="6.2" fill="#b8253f"/>
          <circle cx="247.1" cy="272.1" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="294.6" cy="258.1" r="6.4" fill="#a81f36"/>
          <circle cx="292.5" cy="255.8" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="301.4" cy="269.3" r="5.5" fill="#8f1a2d"/>
          <circle cx="299.6" cy="267.4" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="362.5" cy="315.7" r="6.0" fill="#a81f36"/>
          <circle cx="360.6" cy="313.6" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="233.9" cy="267.3" r="5.2" fill="#c0273f"/>
          <circle cx="232.3" cy="265.5" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="279.5" cy="242.8" r="5.6" fill="#b8253f"/>
          <circle cx="277.7" cy="240.8" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="230.5" cy="319.6" r="6.3" fill="#d63a52"/>
          <circle cx="228.5" cy="317.4" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="236.6" cy="310.4" r="4.7" fill="#a81f36"/>
          <circle cx="235.1" cy="308.8" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="371.4" cy="296.9" r="5.1" fill="#b8253f"/>
          <circle cx="369.7" cy="295.1" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="313.3" cy="323.5" r="4.7" fill="#a81f36"/>
          <circle cx="311.8" cy="321.8" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="300.7" cy="349.3" r="6.2" fill="#a81f36"/>
          <circle cx="298.8" cy="347.1" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="229.5" cy="277.4" r="6.1" fill="#b8253f"/>
          <circle cx="227.5" cy="275.2" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="357.6" cy="248.7" r="4.9" fill="#d63a52"/>
          <circle cx="356.0" cy="247.0" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="317.0" cy="333.9" r="5.0" fill="#a81f36"/>
          <circle cx="315.4" cy="332.2" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="299.6" cy="305.0" r="5.4" fill="#c0273f"/>
          <circle cx="297.9" cy="303.2" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="362.6" cy="281.0" r="5.5" fill="#a81f36"/>
          <circle cx="360.9" cy="279.0" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="252.1" cy="256.4" r="4.7" fill="#d63a52"/>
          <circle cx="250.6" cy="254.7" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="356.2" cy="258.9" r="6.2" fill="#d63a52"/>
          <circle cx="354.2" cy="256.8" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="314.6" cy="252.9" r="5.3" fill="#8f1a2d"/>
          <circle cx="312.9" cy="251.0" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="349.9" cy="338.0" r="4.7" fill="#c0273f"/>
          <circle cx="348.4" cy="336.4" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="343.5" cy="256.2" r="4.9" fill="#a81f36"/>
          <circle cx="341.9" cy="254.5" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="345.7" cy="236.2" r="5.4" fill="#d63a52"/>
          <circle cx="344.0" cy="234.3" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="277.0" cy="302.3" r="4.8" fill="#a81f36"/>
          <circle cx="275.5" cy="300.7" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="277.7" cy="333.9" r="6.1" fill="#a81f36"/>
          <circle cx="275.8" cy="331.7" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="335.1" cy="346.2" r="4.6" fill="#8f1a2d"/>
          <circle cx="333.6" cy="344.6" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="223.3" cy="286.3" r="6.2" fill="#8f1a2d"/>
          <circle cx="221.3" cy="284.2" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="307.9" cy="243.0" r="6.0" fill="#a81f36"/>
          <circle cx="306.0" cy="240.9" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="329.5" cy="227.6" r="6.1" fill="#a81f36"/>
          <circle cx="327.5" cy="225.4" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="253.3" cy="294.8" r="4.7" fill="#c0273f"/>
          <circle cx="251.8" cy="293.2" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="341.0" cy="307.3" r="5.1" fill="#b8253f"/>
          <circle cx="339.4" cy="305.5" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="272.8" cy="227.9" r="5.4" fill="#8f1a2d"/>
          <circle cx="271.0" cy="226.0" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="372.3" cy="269.8" r="6.3" fill="#a81f36"/>
          <circle cx="370.2" cy="267.6" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="305.1" cy="334.6" r="5.0" fill="#d63a52"/>
          <circle cx="303.5" cy="332.8" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="329.4" cy="254.0" r="5.8" fill="#d63a52"/>
          <circle cx="327.5" cy="252.0" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="260.0" cy="236.4" r="6.0" fill="#a81f36"/>
          <circle cx="258.0" cy="234.3" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="330.4" cy="363.1" r="5.2" fill="#a81f36"/>
          <circle cx="328.7" cy="361.2" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="260.4" cy="330.4" r="6.3" fill="#b8253f"/>
          <circle cx="258.4" cy="328.2" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="343.5" cy="356.9" r="6.4" fill="#b8253f"/>
          <circle cx="341.4" cy="354.7" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="274.3" cy="261.1" r="5.6" fill="#a81f36"/>
          <circle cx="272.5" cy="259.1" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="232.7" cy="329.7" r="6.1" fill="#d63a52"/>
          <circle cx="230.8" cy="327.6" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="289.7" cy="337.2" r="5.7" fill="#c0273f"/>
          <circle cx="287.9" cy="335.3" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="242.5" cy="299.4" r="5.5" fill="#b8253f"/>
          <circle cx="240.8" cy="297.5" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="257.8" cy="284.4" r="5.5" fill="#8f1a2d"/>
          <circle cx="256.0" cy="282.4" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="344.7" cy="272.6" r="5.7" fill="#a81f36"/>
          <circle cx="342.9" cy="270.6" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="296.5" cy="358.8" r="6.3" fill="#a81f36"/>
          <circle cx="294.4" cy="356.6" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="315.8" cy="227.1" r="4.9" fill="#b8253f"/>
          <circle cx="314.2" cy="225.4" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="336.2" cy="292.5" r="6.3" fill="#8f1a2d"/>
          <circle cx="334.1" cy="290.3" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="298.1" cy="289.2" r="5.6" fill="#8f1a2d"/>
          <circle cx="296.3" cy="287.2" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="290.1" cy="303.9" r="5.2" fill="#a81f36"/>
          <circle cx="288.5" cy="302.1" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="371.9" cy="330.7" r="6.0" fill="#c0273f"/>
          <circle cx="370.0" cy="328.6" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="325.1" cy="295.5" r="5.1" fill="#d63a52"/>
          <circle cx="323.5" cy="293.7" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="296.4" cy="328.1" r="5.4" fill="#c0273f"/>
          <circle cx="294.7" cy="326.3" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="292.8" cy="277.6" r="4.7" fill="#d63a52"/>
          <circle cx="291.3" cy="275.9" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="280.5" cy="252.4" r="4.7" fill="#8f1a2d"/>
          <circle cx="279.0" cy="250.8" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="268.9" cy="349.6" r="6.3" fill="#a81f36"/>
          <circle cx="266.9" cy="347.4" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="324.5" cy="320.1" r="4.7" fill="#c0273f"/>
          <circle cx="323.0" cy="318.5" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="276.7" cy="364.6" r="5.1" fill="#c0273f"/>
          <circle cx="275.1" cy="362.8" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="266.8" cy="300.0" r="5.2" fill="#d63a52"/>
          <circle cx="265.1" cy="298.2" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="367.1" cy="306.5" r="5.6" fill="#d63a52"/>
          <circle cx="365.4" cy="304.5" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="228.1" cy="302.3" r="5.3" fill="#a81f36"/>
          <circle cx="226.4" cy="300.4" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="345.8" cy="294.9" r="6.1" fill="#c0273f"/>
          <circle cx="343.9" cy="292.8" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="361.2" cy="329.2" r="5.1" fill="#d63a52"/>
          <circle cx="359.6" cy="327.4" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="375.5" cy="281.5" r="5.6" fill="#8f1a2d"/>
          <circle cx="373.7" cy="279.6" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="302.7" cy="377.4" r="5.2" fill="#c0273f"/>
          <circle cx="301.1" cy="375.6" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="306.5" cy="359.9" r="5.6" fill="#a81f36"/>
          <circle cx="304.7" cy="358.0" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="300.2" cy="236.1" r="5.9" fill="#d63a52"/>
          <circle cx="298.3" cy="234.0" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="264.0" cy="369.4" r="4.9" fill="#8f1a2d"/>
          <circle cx="262.4" cy="367.7" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="289.8" cy="237.6" r="4.7" fill="#8f1a2d"/>
          <circle cx="288.3" cy="236.0" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="336.0" cy="239.2" r="6.1" fill="#b8253f"/>
          <circle cx="334.0" cy="237.0" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="295.0" cy="222.3" r="5.5" fill="#d63a52"/>
          <circle cx="293.3" cy="220.4" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="285.6" cy="354.8" r="5.4" fill="#d63a52"/>
          <circle cx="283.9" cy="352.9" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="327.6" cy="278.2" r="6.4" fill="#a81f36"/>
          <circle cx="325.6" cy="276.0" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="309.6" cy="295.9" r="5.4" fill="#b8253f"/>
          <circle cx="307.9" cy="294.0" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="319.1" cy="374.2" r="5.0" fill="#c0273f"/>
          <circle cx="317.5" cy="372.4" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="274.1" cy="285.5" r="5.5" fill="#c0273f"/>
          <circle cx="272.4" cy="283.5" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="355.2" cy="301.2" r="5.4" fill="#c0273f"/>
          <circle cx="353.5" cy="299.4" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="355.3" cy="351.9" r="5.9" fill="#8f1a2d"/>
          <circle cx="353.4" cy="349.9" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="297.3" cy="317.1" r="4.8" fill="#8f1a2d"/>
          <circle cx="295.7" cy="315.4" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="317.8" cy="344.7" r="6.3" fill="#c0273f"/>
          <circle cx="315.7" cy="342.5" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="294.1" cy="247.4" r="6.0" fill="#d63a52"/>
          <circle cx="292.2" cy="245.3" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="274.6" cy="319.9" r="4.9" fill="#b8253f"/>
          <circle cx="273.0" cy="318.1" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="365.4" cy="256.3" r="5.4" fill="#d63a52"/>
          <circle cx="363.7" cy="254.4" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="286.7" cy="376.4" r="4.8" fill="#c0273f"/>
          <circle cx="285.1" cy="374.7" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="235.6" cy="290.9" r="6.3" fill="#8f1a2d"/>
          <circle cx="233.6" cy="288.7" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="285.1" cy="295.0" r="6.0" fill="#8f1a2d"/>
          <circle cx="283.2" cy="292.9" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="315.9" cy="313.5" r="5.5" fill="#8f1a2d"/>
          <circle cx="314.1" cy="311.6" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="242.8" cy="331.2" r="5.0" fill="#a81f36"/>
          <circle cx="241.3" cy="329.4" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="316.1" cy="265.7" r="5.0" fill="#b8253f"/>
          <circle cx="314.5" cy="264.0" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="353.0" cy="283.5" r="4.9" fill="#d63a52"/>
          <circle cx="351.4" cy="281.8" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="255.7" cy="356.0" r="6.1" fill="#c0273f"/>
          <circle cx="253.7" cy="353.9" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="252.6" cy="308.0" r="6.3" fill="#d63a52"/>
          <circle cx="250.6" cy="305.8" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="319.2" cy="304.3" r="6.3" fill="#c0273f"/>
          <circle cx="317.2" cy="302.1" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="270.1" cy="272.9" r="5.9" fill="#d63a52"/>
          <circle cx="268.2" cy="270.9" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="354.3" cy="268.6" r="6.3" fill="#b8253f"/>
          <circle cx="352.3" cy="266.4" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="223.9" cy="312.0" r="6.3" fill="#d63a52"/>
          <circle cx="221.8" cy="309.8" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="249.9" cy="323.6" r="6.3" fill="#a81f36"/>
          <circle cx="247.9" cy="321.4" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="277.1" cy="344.0" r="6.4" fill="#c0273f"/>
          <circle cx="275.1" cy="341.8" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="295.7" cy="369.4" r="6.3" fill="#a81f36"/>
          <circle cx="293.6" cy="367.1" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="240.1" cy="280.5" r="4.8" fill="#c0273f"/>
          <circle cx="238.6" cy="278.8" r="1.3" fill="#ffffff" opacity="0.45"/>
          <circle cx="342.8" cy="318.7" r="6.0" fill="#c0273f"/>
          <circle cx="340.9" cy="316.6" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="318.9" cy="282.9" r="6.4" fill="#8f1a2d"/>
          <circle cx="316.8" cy="280.6" r="1.8" fill="#ffffff" opacity="0.45"/>
          <circle cx="269.0" cy="311.8" r="5.9" fill="#a81f36"/>
          <circle cx="267.1" cy="309.7" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="263.8" cy="253.3" r="5.2" fill="#d63a52"/>
          <circle cx="262.1" cy="251.5" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="265.1" cy="358.6" r="5.9" fill="#d63a52"/>
          <circle cx="263.2" cy="356.6" r="1.6" fill="#ffffff" opacity="0.45"/>
          <circle cx="284.2" cy="284.7" r="6.2" fill="#a81f36"/>
          <circle cx="282.2" cy="282.5" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="286.4" cy="365.3" r="5.3" fill="#b8253f"/>
          <circle cx="284.8" cy="363.4" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="260.1" cy="269.6" r="5.9" fill="#a81f36"/>
          <circle cx="258.2" cy="267.5" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="316.2" cy="363.1" r="5.3" fill="#c0273f"/>
          <circle cx="314.5" cy="361.3" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="306.8" cy="316.3" r="6.0" fill="#d63a52"/>
          <circle cx="304.8" cy="314.2" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="283.5" cy="229.0" r="5.9" fill="#b8253f"/>
          <circle cx="281.6" cy="227.0" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="238.7" cy="251.9" r="6.1" fill="#d63a52"/>
          <circle cx="236.7" cy="249.8" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="376.7" cy="316.4" r="6.2" fill="#8f1a2d"/>
          <circle cx="374.7" cy="314.3" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="364.3" cy="339.7" r="5.2" fill="#a81f36"/>
          <circle cx="362.7" cy="337.9" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="282.8" cy="269.6" r="5.5" fill="#d63a52"/>
          <circle cx="281.0" cy="267.7" r="1.5" fill="#ffffff" opacity="0.45"/>
          <circle cx="327.4" cy="244.7" r="6.1" fill="#d63a52"/>
          <circle cx="325.4" cy="242.6" r="1.7" fill="#ffffff" opacity="0.45"/>
          <circle cx="283.5" cy="311.5" r="4.8" fill="#a81f36"/>
          <circle cx="281.9" cy="309.8" r="1.4" fill="#ffffff" opacity="0.45"/>
          <circle cx="246.5" cy="342.2" r="6.1" fill="#d63a52"/>
          <circle cx="244.6" cy="340.1" r="1.7" fill="#ffffff" opacity="0.45"/>        </g>
        <circle cx="300" cy="300" r="82" fill="none" stroke="#e8c8a8" strokeWidth="1" opacity="0.4" />
      </g>

      <path d="M362 214c4-12 14-20 26-22 0 13-7 24-18 29-6 2-10 0-8-7Z" fill="url(#pg-leaf-a)" />
    </svg>
  );
}
