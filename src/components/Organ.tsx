export function Organ({kind}:{kind:number}){
  return <svg viewBox="0 0 160 140" aria-hidden="true">
    <g stroke="#282443" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      {kind===0?<g>
        <path d="M66 70V37Q65 15 91 17Q119 17 117 54H101Q102 30 88 34Q82 35 82 64Z" fill="#ff7265"/>
        <path d="M41 23H57V55H41ZM68 67Q60 28 110 37L126 38V52Q85 46 86 69Z" fill="#69adf9"/>
        <path d="M65 46C34 28 19 75 51 99Q78 119 115 126C139 93 118 48 93 54Q76 63 65 46Z" fill="#f06464"/>
        <path d="M94 55Q64 72 69 102M73 80L55 72M82 66L94 78L93 96" fill="none" stroke="#883551"/>
        <path d="M43 69Q41 58 51 55" stroke="#ffceac" fill="none"/>
      </g>:kind===1?<g>
        <path d="M72 12H88V47L116 69L104 81L80 60L56 81L44 69L72 47Z" fill="#f8c699"/>
        <path d="M73 23H87M73 35H87"/>
        {[-1,1].map(s=><g key={s} transform={'translate(80 0) scale('+s+' 1)'}>
          <path d="M12 46C23 5 66 64 63 109Q62 129 38 116L19 110Q8 107 10 92Z" fill="#ff938d"/>
          <path d="M13 57L39 81L47 100M39 81L50 78M31 74L28 93" fill="none" stroke="#a3455a"/>
        </g>)}
      </g>:kind===2?<g>
        <path d="M85 83Q83 115 102 129L118 122L103 85" fill="#f4b888"/>
        <path d="M25 92C2 73 18 42 36 42Q37 20 61 24Q82 4 103 25Q130 20 132 48C155 59 147 91 134 94Q130 117 104 109Q88 105 81 93Q39 115 25 92Z" fill="#ff9cb0"/>
        <path d="M36 42Q61 44 51 67M61 24Q58 40 77 45Q96 51 80 67M103 25Q90 41 112 52M132 48Q103 61 112 77M25 92Q42 72 63 87M81 93Q70 79 90 76M134 94Q117 81 100 94" fill="none" stroke="#ad476a"/>
      </g>:kind===3?<g>
        <path d="M63 12V48Q68 70 87 49C110 16 153 55 131 93Q113 127 73 109Q46 94 42 122H23Q24 77 62 84C92 90 45 77 45 47V12Z" fill="#ffac85"/>
        <path d="M100 48Q119 39 124 63" fill="none" stroke="#fff1cd" strokeWidth="7"/>
        <path d="M69 94Q100 111 117 86" fill="none" stroke="#c86254"/>
      </g>:kind===4?<g>
        {['#282443','#ff9e86','#ffd3ab'].map((stroke,i)=><path key={stroke}
          d="M66 12V28H117Q143 28 143 42T117 56H44Q16 56 16 72T44 88H114Q141 88 141 103T114 118H32V105"
          fill="none" stroke={stroke} strokeWidth={[26,18,5][i]}/>)}
      </g>:<g>
        <path d="M28 119L17 106L39 83Q34 43 90 43L124 11L141 27L113 57Q116 101 56 103Z" fill="#fff5c3"/>
        <path d="M33 95Q30 49 75 40L119 29Q128 80 84 96Z" fill="#e65660"/>
        <path d="M40 89Q52 53 99 42M54 91Q98 75 112 46M91 59L73 75" stroke="#ffb99e" strokeWidth="6" fill="none"/>
      </g>}
    </g>
  </svg>;
}
