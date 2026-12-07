import { memo, useId } from 'react'

/**
 * Aaisha's illustrated character: mint hijab, sage kurta and glasses, matching her photo.
 * Drawn as layered SVG with gradients for a soft 3D look.
 *
 * pose:  'stand' | 'walk' | 'sit'   (sit = arms typing, legs hidden behind a desk)
 * mood:  'idle' | 'happy' | 'excited' | 'wave' | 'think' | 'celebrate'
 * look:  'center' | 'left' | 'right' | 'up'   (where her eyes point)
 * holding: null | 'laptop'
 *
 * All looping motion (blink, breathe, walk, wave, type) is CSS keyframes, so it runs on
 * the compositor and stays cheap even with several characters on screen.
 */
function Girl({ pose = 'stand', mood = 'idle', look = 'center', holding = null, className = '', style }) {
  const uid = useId().replace(/:/g, '')
  const id = (n) => `${n}-${uid}`
  const waving = mood === 'wave' || mood === 'excited'
  const smiling = mood !== 'idle' && mood !== 'think'

  return (
    <svg
      viewBox="0 0 200 320"
      className={`girl girl--${pose} mood--${mood} look--${look} ${holding ? 'is-holding' : ''} ${waving ? 'is-waving' : ''} ${smiling ? 'is-happy' : ''} ${className}`}
      style={style}
      role="img"
      aria-label="Illustrated character of Aaisha in a mint hijab and glasses"
    >
      <defs>
        <radialGradient id={id('skin')} cx="45%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#FFF1EA" />
          <stop offset="65%" stopColor="#FFDCCD" />
          <stop offset="100%" stopColor="#F5C3B2" />
        </radialGradient>
        <linearGradient id={id('hijab')} x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#D2F1E6" />
          <stop offset="55%" stopColor="#A9DECB" />
          <stop offset="100%" stopColor="#86C7B0" />
        </linearGradient>
        <linearGradient id={id('kurta')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F1F5EC" />
          <stop offset="55%" stopColor="#DDE8D6" />
          <stop offset="100%" stopColor="#C5D7BE" />
        </linearGradient>
        <linearGradient id={id('sleeve')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E9F0E4" />
          <stop offset="100%" stopColor="#CDDDC6" />
        </linearGradient>
        <linearGradient id={id('trousers')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#DCE7D5" />
          <stop offset="100%" stopColor="#BDD0B6" />
        </linearGradient>
        <radialGradient id={id('shine')} cx="35%" cy="25%" r="40%">
          <stop offset="0%" stopColor="#fff" stopOpacity=".55" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* soft ground shadow */}
      {pose !== 'sit' && <ellipse className="girl__shadow" cx="100" cy="304" rx="46" ry="7" fill="#9FCBBB" opacity=".4" />}

      <g className="girl__body">
        {/* legs */}
        {pose !== 'sit' && (
          <g className="girl__legs">
            <g className="girl__leg girl__leg--l">
              <rect x="80" y="226" width="17" height="66" rx="8" fill={`url(#${id('trousers')})`} />
              <path d="M74 292 q0 -10 12 -10 h6 q8 0 8 10 z" fill="#fff" stroke="#9ED3C1" strokeWidth="2" />
            </g>
            <g className="girl__leg girl__leg--r">
              <rect x="103" y="226" width="17" height="66" rx="8" fill={`url(#${id('trousers')})`} />
              <path d="M100 292 q0 -10 8 -10 h6 q12 0 12 10 z" fill="#fff" stroke="#9ED3C1" strokeWidth="2" />
            </g>
          </g>
        )}

        {/* hijab (back), falling onto the shoulders */}
        <path
          d="M100 30 C60 30 44 62 46 100 C47 130 52 150 62 164 L138 164 C148 150 153 130 154 100 C156 62 140 30 100 30Z"
          fill={`url(#${id('hijab')})`}
        />

        {/* left arm (viewer's left) */}
        <g className="girl__arm girl__arm--l">
          <rect x="52" y="150" width="20" height="70" rx="10" fill={`url(#${id('sleeve')})`} />
          <circle cx="62" cy="222" r="9.5" fill={`url(#${id('skin')})`} />
        </g>

        {/* kurta / torso, with a line of embroidery down the front */}
        <path
          d="M60 164 Q62 142 100 142 Q138 142 140 164 L146 236 Q100 248 54 236 Z"
          fill={`url(#${id('kurta')})`}
        />
        {[162, 172, 182, 192, 202].map((y) => (
          <circle key={y} cx="108" cy={y} r="2.2" fill="#fff" stroke="#B9CBB3" strokeWidth=".8" />
        ))}
        <path d="M60 164 Q62 142 100 142 Q138 142 140 164 L146 236 Q100 248 54 236 Z" fill={`url(#${id('shine')})`} />
        {/* hijab wrap around the neck and its long end draping down */}
        <path d="M62 146 Q100 176 138 146 L141 164 Q100 192 59 164 Z" fill={`url(#${id('hijab')})`} />
        <path d="M59 160 Q54 200 64 240 L88 240 Q80 202 86 172 Z" fill={`url(#${id('hijab')})`} />
        <path d="M70 178 Q68 206 74 234" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />

        {/* right arm — this is the waving one */}
        <g className="girl__arm girl__arm--r">
          <rect x="128" y="150" width="20" height="70" rx="10" fill={`url(#${id('sleeve')})`} />
          <circle cx="138" cy="222" r="9.5" fill={`url(#${id('skin')})`} />
        </g>

        {holding === 'laptop' && (
          <g className="girl__laptop">
            <path d="M66 214 h68 l6 9 h-80z" fill="#CDEBDD" stroke="#7FBFA9" strokeWidth="2" strokeLinejoin="round" />
            <rect x="70" y="174" width="60" height="42" rx="6" fill="#FFFFFF" stroke="#7FBFA9" strokeWidth="2.5" />
            <path className="girl__laptop-heart" d="M100 203 c-7 -5 -11 -9 -11 -13 a5 5 0 0 1 11 -2 a5 5 0 0 1 11 2 c0 4 -4 8 -11 13z" fill="#6ABAA2" />
            <circle cx="60" cy="214" r="9" fill="#FFDCCD" />
            <circle cx="140" cy="214" r="9" fill="#FFDCCD" />
          </g>
        )}

        {/* head */}
        <g className="girl__head">
          <rect x="92" y="128" width="16" height="18" rx="6" fill="#F5C3B2" />
          {/* face */}
          <ellipse cx="100" cy="96" rx="42" ry="44" fill={`url(#${id('skin')})`} />
          {/* hijab framing the face (the face shows through the oval opening) */}
          <path
            fillRule="evenodd"
            d="M100 34 C62 34 45 64 47 100 C49 134 68 158 100 160 C132 158 151 134 153 100 C155 64 138 34 100 34Z M64 103 a36 42 0 1 0 72 0 a36 42 0 1 0 -72 0Z"
            fill={`url(#${id('hijab')})`}
          />
          <path d="M70 66 Q100 50 130 66" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2.2" strokeLinecap="round" />
          {/* eyes */}
          <g className="girl__eyes">
            {smiling ? (
              <>
                <path d="M77 102 q7 -9 14 0" fill="none" stroke="#3E2433" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M109 102 q7 -9 14 0" fill="none" stroke="#3E2433" strokeWidth="3.5" strokeLinecap="round" />
              </>
            ) : (
              <g className="girl__blink">
                <ellipse cx="84" cy="101" rx="6" ry="8" fill="#3E2433" />
                <ellipse cx="116" cy="101" rx="6" ry="8" fill="#3E2433" />
                <circle cx="86.5" cy="97.5" r="2.4" fill="#fff" />
                <circle cx="118.5" cy="97.5" r="2.4" fill="#fff" />
                <circle cx="82" cy="104" r="1.2" fill="#fff" />
                <circle cx="114" cy="104" r="1.2" fill="#fff" />
              </g>
            )}
          </g>
          {/* glasses */}
          <g fill="none" stroke="#8A9893" strokeWidth="2.4" opacity=".9">
            <circle cx="84" cy="101" r="13.5" />
            <circle cx="116" cy="101" r="13.5" />
            <path d="M97.5 100 q2.5 -3 5 0" />
          </g>
          {/* blush */}
          <ellipse className="girl__blush" cx="72" cy="119" rx="8" ry="4.2" fill="#F2A7B5" opacity=".6" />
          <ellipse className="girl__blush" cx="128" cy="119" rx="8" ry="4.2" fill="#F2A7B5" opacity=".6" />
          {/* mouth */}
          {smiling ? (
            <path d="M90 119 Q100 134 110 119 Z" fill="#D2577F" stroke="#B9466D" strokeWidth="1.5" strokeLinejoin="round" />
          ) : (
            <path d="M92 121 Q100 128 108 121" fill="none" stroke="#B9466D" strokeWidth="2.6" strokeLinecap="round" />
          )}
        </g>
      </g>
      {mood === 'think' && (
        <g className="girl__think">
          <circle cx="150" cy="62" r="4" fill="#fff" stroke="#9ED3C1" strokeWidth="2" />
          <circle cx="160" cy="46" r="6" fill="#fff" stroke="#9ED3C1" strokeWidth="2" />
          <circle cx="178" cy="22" r="17" fill="#fff" stroke="#9ED3C1" strokeWidth="2.5" />
          <text x="178" y="30" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="800" fontSize="22" fill="#467A6B">?</text>
        </g>
      )}
    </svg>
  )
}

export default memo(Girl)
