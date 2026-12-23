const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./GLTFLoader-FfGEbzyd.js","./BufferGeometryUtils-Dh7U3t49.js"])))=>i.map(i=>d[i]);
import{$n as e,A as t,An as n,B as r,Bn as i,Bt as a,C as o,Cr as s,Ct as c,D as l,Dn as u,Dr as d,Dt as f,E as p,En as m,Er as h,Et as g,F as _,Ft as v,G as y,Hn as b,It as x,J as S,Jn as C,Jt as w,L as T,Ln as E,Lt as D,M as O,Mn as k,Mt as A,N as j,Nt as ee,O as M,On as N,Or as te,Ot as ne,P as re,Pt as ie,Qn as P,R as ae,Rn as oe,Rt as F,S as I,Sr as se,St as ce,T as le,Tn as ue,Tr as L,Tt as R,U as de,Ut as fe,V as pe,Vn as me,W as he,Y as ge,Yn as _e,Yt as et,Zn as tt,_ as nt,_r as rt,_t as z,b as it,br as at,bt as ot,c as st,cr as ct,ct as lt,d as ut,dr as B,dt,er as V,fr as ft,ft as pt,g as mt,gr as ht,h as H,hr as gt,ir as _t,j as en,jn as U,jt as W,k as tn,kt as nn,l as rn,lr as an,lt as on,m as sn,mr as cn,n as ln,nr as un,nt as dn,o as fn,or as pn,p as mn,q as hn,qn as gn,qt as _n,rt as er,sr as tr,t as nr,tr as rr,u as ir,ur as ar,ut as or,v as G,vr as sr,vt as cr,w as lr,wr as ur,wt as dr,x as fr,xr as pr,xt as mr,y as hr,yr as gr,yt as K,z as _r,zn as ei}from"./BufferGeometryUtils-Dh7U3t49.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function ti(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ni(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ri=class extends gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new o(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new rn(5,5,5),a=new i({name:`CubemapFromEquirect`,uniforms:rt(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let o=new K(r,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=lt),new fr(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ii=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fr(1,10,null),this._boxMesh=new K(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ci(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=si(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ci(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=si(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ai(e,t,n){return new ri(e,{minFilter:on,generateMipmaps:t,type:he,colorSpace:dt,depthBuffer:n})}function oi(e,t,n){return new i({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function si(e){return oi(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ci(e){return oi(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var li=256,ui=256,di=512,fi=class{constructor(e){this._cubeMapGenerator=new ii(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pr(6/i),16),li),o=Math.min(2*a,ui),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ai(a,!1,!1),n.texture.minFilter=lt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pi());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pr(n),ui),di);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ai(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pi(){return oi(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var J={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new ar(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new ar(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},mi={basic:{uniforms:L([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:L([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:L([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:L([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:L([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:L([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:L([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:L([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:L([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:L([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:L([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:L([J.common,J.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:L([J.lights,J.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};mi.physical={uniforms:L([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new ar(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new ar},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new ar},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var hi={r:0,b:0,g:0},gi=new cr,_i=new z;_i.set(-1,0,0,0,1,0,0,0,1);function ea(e,t,n,r,a,o){let c=new G(0),l=a===!0?0:1,u,d,f=null,p=0,m=null,h=new WeakMap,g=null;function _(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?y(e):t.get(n)}return n}function y(t){let n=t.background,r=h.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},h.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;g===null&&(g=new fi(e)),r.renderTarget=g.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function b(t,r){t.getRGB(hi,s(e)),n.buffers.color.setClear(hi.r,hi.g,hi.b,r,o)}return{getClearColor:function(){return c},setClearColor:function(e,t=1){c.set(e),l=t,b(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(e){l=e,b(c,l)},render:function(t){let r=!1,i=_(t);i===null?b(c,l):i&&i.isColor&&(b(i,1),r=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?n.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,o),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let a=_(n);a&&a.isCubeTexture?(d===void 0&&(d=new K(new rn(1,1,1),new i({name:`BackgroundCubeMaterial`,uniforms:rt(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute(`normal`),d.geometry.deleteAttribute(`uv`),d.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),d.material.uniforms.envMap.value=a,d.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(gi.makeRotationFromEuler(n.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(_i),d.material.toneMapped=hr.getTransfer(a.colorSpace)!==oe,(f!==a||p!==a.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,f=a,p=a.version,m=e.toneMapping),d.layers.enableAll(),t.unshift(d,d.geometry,d.material,0,0,null)):a&&a.isTexture&&(u===void 0&&(u=new K(new v(2,2),new i({name:`BackgroundMaterial`,uniforms:rt(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=a,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.toneMapped=hr.getTransfer(a.colorSpace)!==oe,a.matrixAutoUpdate===!0&&a.updateMatrix(),u.material.uniforms.uvTransform.value.copy(a.matrix),(f!==a||p!==a.version||m!==e.toneMapping)&&(u.material.needsUpdate=!0,f=a,p=a.version,m=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null))},dispose:function(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}}}function ta(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function na(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ra(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(d(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&d(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&d(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,maxSamples:y,samples:b}}function ia(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ie,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var aa=256,oa=3,sa=20,ca=256,la=16,ua=3,da=new B,fa=new G,pa=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ii(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=da}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fa));let h=new fr(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(aa,pr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?aa:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ai(e,!1,!1),n=Math.log2(e)-oa;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ai(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ma(),this._integrationMaterial=ha());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/la);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ua)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ca*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ga());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ma(){return oi(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ca}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ha(){return oi(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:la}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ga(){return oi(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sa}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function _a(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ri(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new pa(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new pa(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function eo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&te(`WebGLRenderer: `+e+` extension not supported.`),t}}}function to(t,n,r,i){let a={},o=new WeakMap,s=new FinalizationRegistry(e=>delete a[e]);function c(e){l(e.target)}function l(e){e.index!==null&&n.remove(e.index);for(let t in e.attributes)n.remove(e.attributes[t]);e.removeEventListener(`dispose`,c),delete a[e.id],s.unregister(e);let t=o.get(e);t&&(n.remove(t),o.delete(e)),i.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,r.memory.geometries--}function u(t){let r=t.index,i=t.attributes.position,a=0;if(i===void 0)return;let s=r===null?i.count-1:r.count,c=new(i.count>=65535?V:e)(Math.ceil(s/3)*6,1),l=c.array;if(r!==null){let e=r.array;a=r.version;for(let t=0,n=0;t<s;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];l[n++]=r,l[n++]=i,l[n++]=i,l[n++]=a,l[n++]=a,l[n++]=r}}else{a=i.version;for(let e=0,t=0;e<s;e+=3){let n=e+0,r=e+1,i=e+2;l[t++]=n,l[t++]=r,l[t++]=r,l[t++]=i,l[t++]=i,l[t++]=n}}c.version=a;let u=o.get(t);u&&n.remove(u),o.set(t,c)}return{get:function(e,t){return a[t.id]===void 0&&(t.addEventListener(`dispose`,c),a[t.id]=new WeakRef(t),s.register(t,t.id,t),r.memory.geometries++),t},update:function(e){let r=e.attributes;for(let e in r)n.update(r[e],t.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=o.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&u(e)}else u(e);return o.get(e)},dispose:function(){for(let e in a){let t=a[e].deref();t!==void 0&&l(t)}}}}function no(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ro(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:at(`WebGLInfo: Unknown draw mode:`,r)}}}}function io(e,t,n){let r=new WeakMap,i=new ft;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let m=o.attributes.position.count*f,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new p(g,m,h,u);_.type=ae,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new ar(m,h)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ao(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var oo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function so(e,n,r,i,a,o){let s=new gt(n,r,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,d=null,f=new ut;f.setAttribute(`position`,new T([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new T([0,2,0,0,2,0],2));let p=new u({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new K(f,p),h=new A(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let n=s.width,r=s.height;x.length>0&&c===null&&(c=new gt(n,r,{type:he,depthBuffer:!1,stencilBuffer:!1}),l=new gt(n,r,{type:he,depthBuffer:!1,stencilBuffer:!1}));let i=a===!0&&x.some(e=>e.needsDepthTexture===!0);i!==(s.depthTexture!==null)&&(i===!0&&d===null&&(d=new t(n,r),o===!0&&(d.format=tn,d.type=_t)),s.dispose(),s.depthTexture=i?d:null,s.resolveDepthBuffer=i,s.storeMultisampledDepthBuffer=i);for(let e=0;e<x.length;e++){let t=x[e];t.setSize&&t.setSize(n,r),i&&t.needsDepthTexture===!0&&t.setDepthTexture&&t.setDepthTexture(d)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(s),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=s,i=c;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},hr.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=oo[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d!==null&&d.dispose(),f.dispose(),p.dispose()}}var co=new _e,lo=new t(1,1),uo=new I(1),fo=new p,po=new le,mo=new o,ho=[],go=[],_o=new Float32Array(16),es=new Float32Array(9),ts=new Float32Array(4);function ns(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ho[i];if(a===void 0&&(a=new Float32Array(i),ho[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function is(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function as(e,t){let n=go[t];n===void 0&&(n=new Int32Array(t),go[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function os(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rs(n,t))return;e.uniform2fv(this.addr,t),is(n,t)}}function cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rs(n,t))return;e.uniform3fv(this.addr,t),is(n,t)}}function ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rs(n,t))return;e.uniform4fv(this.addr,t),is(n,t)}}function us(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),is(n,t)}else{if(rs(n,r))return;ts.set(r),e.uniformMatrix2fv(this.addr,!1,ts),is(n,r)}}function ds(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),is(n,t)}else{if(rs(n,r))return;es.set(r),e.uniformMatrix3fv(this.addr,!1,es),is(n,r)}}function fs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),is(n,t)}else{if(rs(n,r))return;_o.set(r),e.uniformMatrix4fv(this.addr,!1,_o),is(n,r)}}function ps(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rs(n,t))return;e.uniform2iv(this.addr,t),is(n,t)}}function hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rs(n,t))return;e.uniform3iv(this.addr,t),is(n,t)}}function gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rs(n,t))return;e.uniform4iv(this.addr,t),is(n,t)}}function _s(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rs(n,t))return;e.uniform2uiv(this.addr,t),is(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rs(n,t))return;e.uniform3uiv(this.addr,t),is(n,t)}}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rs(n,t))return;e.uniform4uiv(this.addr,t),is(n,t)}}function rc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ic(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?rc(lo):co,n.setTexture2D(t||a,i)}function ac(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||po,i)}function oc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?rc(uo):mo,n.setTextureCube(t||a,i)}function sc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fo,i)}function cc(e){switch(e){case 5126:return os;case 35664:return ss;case 35665:return cs;case 35666:return ls;case 35674:return us;case 35675:return ds;case 35676:return fs;case 5124:case 35670:return ps;case 35667:case 35671:return ms;case 35668:case 35672:return hs;case 35669:case 35673:return gs;case 5125:return _s;case 36294:return ec;case 36295:return tc;case 36296:return nc;case 35678:case 36198:case 36298:case 36306:case 35682:return ic;case 35679:case 36299:case 36307:return ac;case 35680:case 36300:case 36308:case 36293:return oc;case 36289:case 36303:case 36311:case 36292:return sc}}function lc(e,t){e.uniform1fv(this.addr,t)}function uc(e,t){let n=ns(t,this.size,2);e.uniform2fv(this.addr,n)}function dc(e,t){let n=ns(t,this.size,3);e.uniform3fv(this.addr,n)}function fc(e,t){let n=ns(t,this.size,4);e.uniform4fv(this.addr,n)}function pc(e,t){let n=ns(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function mc(e,t){let n=ns(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hc(e,t){let n=ns(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gc(e,t){e.uniform1iv(this.addr,t)}function _c(e,t){e.uniform2iv(this.addr,t)}function el(e,t){e.uniform3iv(this.addr,t)}function tl(e,t){e.uniform4iv(this.addr,t)}function nl(e,t){e.uniform1uiv(this.addr,t)}function rl(e,t){e.uniform2uiv(this.addr,t)}function il(e,t){e.uniform3uiv(this.addr,t)}function al(e,t){e.uniform4uiv(this.addr,t)}function ol(e,t,n){let r=this.cache,i=t.length,a=as(n,i),o;rs(r,a)||(e.uniform1iv(this.addr,a),is(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?rc(lo):co;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function sl(e,t,n){let r=this.cache,i=t.length,a=as(n,i);rs(r,a)||(e.uniform1iv(this.addr,a),is(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||po,a[e])}function cl(e,t,n){let r=this.cache,i=t.length,a=as(n,i),o;rs(r,a)||(e.uniform1iv(this.addr,a),is(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?rc(uo):mo;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ll(e,t,n){let r=this.cache,i=t.length,a=as(n,i);rs(r,a)||(e.uniform1iv(this.addr,a),is(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fo,a[e])}function ul(e){switch(e){case 5126:return lc;case 35664:return uc;case 35665:return dc;case 35666:return fc;case 35674:return pc;case 35675:return mc;case 35676:return hc;case 5124:case 35670:return gc;case 35667:case 35671:return _c;case 35668:case 35672:return el;case 35669:case 35673:return tl;case 5125:return nl;case 36294:return rl;case 36295:return il;case 36296:return al;case 35678:case 36198:case 36298:case 36306:case 35682:return ol;case 35679:case 36299:case 36307:return sl;case 35680:case 36300:case 36308:case 36293:return cl;case 36289:case 36303:case 36311:case 36292:return ll}}var dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cc(t.type)}},fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ul(t.type)}},pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ml=/(\w+)(\])?(\[|\.)?/g;function hl(e,t){e.seq.push(t),e.map[t.id]=t}function gl(e,t,n){let r=e.name,i=r.length;for(ml.lastIndex=0;;){let a=ml.exec(r),o=ml.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){hl(n,l===void 0?new dl(s,e,t):new fl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new pl(s),hl(n,e)),n=e}}}var _l=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);gl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function eu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var tu=37297,nu=0;function ru(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var iu=new z;function au(e){hr._getMatrix(iu,hr.workingColorSpace,e);let t=`mat3( ${iu.elements.map(e=>e.toFixed(4))} )`;switch(hr.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case oe:return[t,`sRGBTransferOETF`];default:return d(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ou(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ru(e.getShaderSource(t),r)}return i}var su={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},cu=new B;function lu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function uu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function du(e){return e!==``}function fu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mu=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(e){return e.replace(mu,gu)}function gu(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return hu(n)}var _u=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(e){return e.replace(_u,td)}function td(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var rd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},id={302:`ENVMAP_MODE_REFRACTION`},ad={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function od(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return rd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:id[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,f=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ad[n.combine]||`ENVMAP_BLENDING_NONE`,p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(du).join(`
`),m=lu(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(du).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(du).join(`
`)).length>0&&(_+=`
`)):(g=[nd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(du).join(`
`),_=[nd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+f:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=su[t];return n===void 0?(d(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=au(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(hr.getLuminanceCoefficients(cu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${cu.x.toFixed(4)}, ${cu.y.toFixed(4)}, ${cu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(du).join(`
`)),o=hu(o),o=fu(o,n),o=pu(o,n),s=hu(s),s=fu(s,n),s=pu(s,n),o=ed(o),s=ed(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=eu(i,i.VERTEX_SHADER,y),S=eu(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=ou(i,x,`vertex`),n=ou(i,S,`fragment`);at(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):d(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new _l(i,h),T=uu(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,tu)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nu++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var sd=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ld(e),t.set(e,n)),n}},ld=class{constructor(e){this.id=sd++,this.code=e,this.usedTimes=0}};function ud(e,t,n,r,i,a){let o=new er,s=new cd,c=new Set,l=[],u=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=p[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&d(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),C){let e=mi[C];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let ee=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=h.isInstancedMesh===!0,te=h.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!S,P=ie&&S.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,L=i.anisotropy>0,R=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=L&&!!i.anisotropyMap,et=R&&!!i.clearcoatMap,tt=R&&!!i.clearcoatNormalMap,nt=R&&!!i.clearcoatRoughnessMap,rt=de&&!!i.diffuseRoughnessMap,z=me&&!!i.iridescenceMap,it=me&&!!i.iridescenceThicknessMap,at=he&&!!i.sheenColorMap,ot=he&&!!i.sheenRoughnessMap,st=!!i.specularMap,ct=!!i.specularColorMap,lt=!!i.specularIntensityMap,ut=ge&&!!i.transmissionMap,B=ge&&!!i.thicknessMap,dt=!!i.gradientMap,V=!!i.alphaMap,ft=i.alphaTest>0,pt=!!i.alphaHash,mt=!!i.extensions,ht=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ht=e.toneMapping);let H=P?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,gt={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:te,batchingColor:te&&h._colorsTexture!==null,instancing:N,instancingColor:N&&h.instanceColor!==null,instancingMorph:N&&h.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:hr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&S.mapping,envMapPMREM:P,envMapMaxLod:P?H.length-1:null,envMapSize:P?H[0].width:null,aoMap:ae,lightMap:oe,bumpMap:F,normalMap:I,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:le,roughnessMap:ue,anisotropy:L,anisotropyMap:_e,clearcoat:R,clearcoatMap:et,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,diffuseRoughness:de,diffuseRoughnessMap:rt,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:z,iridescenceThicknessMap:it,sheen:he,sheenColorMap:at,sheenRoughnessMap:ot,specularMap:st,specularColorMap:ct,specularIntensityMap:lt,transmission:ge,transmissionMap:ut,thicknessMap:B,gradientMap:dt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:V,alphaTest:ft,alphaHash:pt,combine:i.combine,mapUv:ne&&m(i.map.channel),aoMapUv:ae&&m(i.aoMap.channel),lightMapUv:oe&&m(i.lightMap.channel),bumpMapUv:F&&m(i.bumpMap.channel),normalMapUv:I&&m(i.normalMap.channel),displacementMapUv:se&&m(i.displacementMap.channel),emissiveMapUv:ce&&m(i.emissiveMap.channel),metalnessMapUv:le&&m(i.metalnessMap.channel),roughnessMapUv:ue&&m(i.roughnessMap.channel),anisotropyMapUv:_e&&m(i.anisotropyMap.channel),clearcoatMapUv:et&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:tt&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:z&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:it&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:at&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:ot&&m(i.sheenRoughnessMap.channel),specularMapUv:st&&m(i.specularMap.channel),specularColorMapUv:ct&&m(i.specularColorMap.channel),specularIntensityMapUv:lt&&m(i.specularIntensityMap.channel),transmissionMapUv:ut&&m(i.transmissionMap.channel),thicknessMapUv:B&&m(i.thicknessMap.channel),alphaMapUv:V&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(I||L),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(ne||V),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&hr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&hr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(h(t,e),g(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=mi[t];n=rr.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new od(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function dd(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function fd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function md(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||fd),r.length>1&&r.sort(t||pd),i.length>1&&i.sort(t||pd)}}}function hd(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new md,e.set(t,[i])):n>=r.length?(i=new md,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function gd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new G};break;case`SpotLight`:n={position:new B,direction:new B,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function _d(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ar};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ar,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ef=0;function tf(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function nf(e){let t=new gd,n=_d(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new cr,o=new cr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(tf);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ef++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function rf(e){let t=new nf(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function af(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new rf(e),t.set(n,[a])):r>=i.length?(a=new rf(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var of=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sf=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cf=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],lf=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],uf=new cr,df=new B,ff=new B;function pf(e,n,a){let o=new r,s=new ar,c=new ar,l=new ft,u=new mr,p=new ce,m={},h=a.maxTextureSize,g={0:1,1:0,2:2},_=new i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ar},radius:{value:4}},vertexShader:of,fragmentShader:sf}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new ut;y.setAttribute(`position`,new ir(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new K(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(n,r,i){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||n.length===0)return;this.type===2&&(d(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let a=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let g=S!==this.type;g&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let a=0,u=n.length;a<u;a++){let u=n[a],p=u.shadow;if(p===void 0){d(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;s.copy(p.mapSize);let _=p.getFrameExtents();s.multiply(_),c.copy(p.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(c.x=Math.floor(h/_.x),s.x=c.x*_.x,p.mapSize.x=c.x),s.y>h&&(c.y=Math.floor(h/_.y),s.y=c.y*_.y,p.mapSize.y=c.y));let v=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=v,p.map===null||g===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(u.isPointLight){d(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new gt(s.x,s.y,{format:ue,type:he,minFilter:lt,magFilter:lt,generateMipmaps:!1}),p.map.texture.name=u.name+`.shadowMap`,p.map.depthTexture=new t(s.x,s.y,ae),p.map.depthTexture.name=u.name+`.shadowMapDepth`,p.map.depthTexture.format=M,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=f,p.map.depthTexture.magFilter=f}else u.isPointLight?(p.map=new ri(s.x),p.map.depthTexture=new I(s.x,pn)):(p.map=new gt(s.x,s.y),p.map.depthTexture=new t(s.x,s.y,pn)),p.map.depthTexture.name=u.name+`.shadowMap`,p.map.depthTexture.format=M,this.type===1?(p.map.depthTexture.compareFunction=v?518:515,p.map.depthTexture.minFilter=lt,p.map.depthTexture.magFilter=lt):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=f,p.map.depthTexture.magFilter=f);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==s.x||p.map.height!==s.y)&&p.map.setSize(s.x,s.y);let y=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();u.isPointLight!==!0&&p.updateMatrices(u,i);let b=p.camera.layers.mask&0xfffffffe?p.camera.layers:i.layers;for(let t=0;t<y;t++){let n=p.getCamera(t);if(u.isPointLight){let e=p.camera,n=p.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),df.setFromMatrixPosition(u.matrixWorld),e.position.copy(df),ff.copy(e.position),ff.add(cf[t]),e.up.copy(lf[t]),e.lookAt(ff),e.updateMatrixWorld(),n.makeTranslation(-df.x,-df.y,-df.z),uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(uf,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);l.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),m.viewport(l)}o=p.getFrustum(t),T(r,i,n,u,b,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,i),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(a,u,p)};function C(t,r){let i=n.update(b);_.defines.VSM_SAMPLES!==t.blurSamples&&(_.defines.VSM_SAMPLES=t.blurSamples,v.defines.VSM_SAMPLES=t.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),t.mapPass===null?t.mapPass=new gt(s.x,s.y,{format:ue,type:he}):(t.mapPass.width!==t.map.width||t.mapPass.height!==t.map.height)&&t.mapPass.setSize(t.map.width,t.map.height),_.uniforms.shadow_pass.value=t.map.depthTexture,_.uniforms.resolution.value.set(t.map.width,t.map.height),_.uniforms.radius.value=t.radius,e.setRenderTarget(t.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=t.mapPass.texture,v.uniforms.resolution.value.set(t.map.width,t.map.height),v.uniforms.radius.value=t.radius,e.setRenderTarget(t.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:u,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(t,r,i,a,s,c){if(t.visible===!1)return;if(t.layers.test(s)&&(t.isMesh||t.isLine||t.isPoints)&&(t.castShadow||t.receiveShadow&&c===3)&&(!t.frustumCulled||t.intersectsFrustum(o))){t.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,t.matrixWorld);let o=n.update(t),s=t.material;if(Array.isArray(s)){let n=o.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=w(t,d,a,c);t.onBeforeShadow(e,t,r,i,o,n,u),e.renderBufferDirect(i,null,o,n,t,u),t.onAfterShadow(e,t,r,i,o,n,u)}}}else if(s.visible){let n=w(t,s,a,c);t.onBeforeShadow(e,t,r,i,o,n,null),e.renderBufferDirect(i,null,o,n,t,null),t.onAfterShadow(e,t,r,i,o,n,null)}}let l=t.children;for(let e=0,t=l.length;e<t;e++)T(l[e],r,i,a,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function mf(e,t){let n=new function(){let t=!1,n=new ft,r=null,i=new ft(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=k[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ee=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),j=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(M)[1]),j=ee>=1);let N=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ft().fromArray(ne),P=new ft().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),ue(!1),L(1),F(e.CULL_FACE),le(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:at(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:at(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:at(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:at(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function L(t){t===0?I(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function R(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),R(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:L,setLineWidth:function(t){t!==E&&(j&&e.lineWidth(t),E=t)},setPolygonOffset:R,setScissorTest:function(t){t?F(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+A-1:N);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){at(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){at(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){at(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){at(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){at(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){at(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){at(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){at(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){at(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){at(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function hf(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ar,u=new WeakMap,p=new Set,m,h=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):gr(`canvas`)}function x(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=b(n,a));let o=t?b(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),d(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&d(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];d(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||d(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pt:hr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,d(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,_.add(t),v.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function A(e){ee(e.target)}function j(e){M(e.target)}function ee(e){e.removeEventListener(`dispose`,A),k(e),N(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&p.delete(e)}function M(e){e.removeEventListener(`dispose`,j),k(e),ie(e)}function N(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],o.memory.textures--}function ie(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)d(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)d(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function F(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let I={[U]:e.REPEAT,[nt]:e.CLAMP_TO_EDGE,[g]:e.MIRRORED_REPEAT},ce={[f]:e.NEAREST,[nn]:e.NEAREST_MIPMAP_NEAREST,[ne]:e.NEAREST_MIPMAP_LINEAR,[lt]:e.LINEAR,[or]:e.LINEAR_MIPMAP_NEAREST,[on]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&te(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=f,s=s!==1003&&s!==1006&&a.mipmaps.length>0?nn:f),e.texParameteri(n,e.TEXTURE_WRAP_S,I[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,I[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,I[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function L(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let s=ae(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function R(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=R(n.start,r.width,4),c=R(t.start,r.width,4);n.start<=i+1&&a===c&&R(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=L(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=hr.getPrimaries(hr.workingColorSpace),r=o.colorSpace===``?null:hr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=x(o.image,!1,i.maxTextureSize);r=z(o,r);let m=a.convert(o.format,o.colorSpace),h=a.convert(o.type),g=T(o.internalFormat,m,h,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let _,v=o.mipmaps,y=o.isVideoTexture!==!0,b=f.__version===void 0||l===!0,w=u.dataReady,O=D(o,r);if(o.isDepthTexture)g=E(o.format===tn,o.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,null));else if(o.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,O,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data);o.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,O,g,r.width,r.height),w&&de(o,r,m,h)):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,g,v[0].width,v[0].height,r.depth);for(let t=0,i=v.length;t<i;t++)if(_=v[t],o.format!==1023){if(m!==null){if(y){if(w){if(o.layerUpdates.size>0){let r=se(_.width,_.height,o.format,o.type);for(let i of o.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,m,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,_.data,0,0)}else d(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?w&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,m,h,_.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,O,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],o.format===1023?y?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data):m===null?d(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?w&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(o.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,g,r.width,r.height,r.depth),w){if(o.layerUpdates.size>0){let t=se(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,m,h,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,r.width,r.height,r.depth,0,m,h,r.data)}else if(o.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,O,g,r.width,r.height,r.depth),w&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)):n.texImage3D(e.TEXTURE_3D,0,g,r.width,r.height,r.depth,0,m,h,r.data);else if(o.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,O,g,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<O;r++)n.texImage2D(e.TEXTURE_2D,r,g,t,i,0,m,h,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),p.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=it(v[0]);n.texStorage2D(e.TEXTURE_2D,O,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,_):n.texImage2D(e.TEXTURE_2D,t,g,m,h,_);o.generateMipmaps=!1}else if(y){if(b){let t=it(r);n.texStorage2D(e.TEXTURE_2D,O,g,t.width,t.height)}w&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,r)}else n.texImage2D(e.TEXTURE_2D,0,g,m,h,r);S(o)&&o.mipmapsAutoUpdate===!0&&C(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=L(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=hr.getPrimaries(hr.workingColorSpace),r=o.colorSpace===``?null:hr.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=x(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=z(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=T(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,w=u.__version===void 0||c===!0,O=l.dataReady,k=D(o,g),A;if(ue(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=E(o.format===tn,o.type),w){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];o.format===1023?b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?d(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(A=o.mipmaps,b&&w){A.length>0&&k++;let t=it(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}S(o)&&o.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=T(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,tt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=T(o.internalFormat,c,l,o.normalized,o.colorSpace);rt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?F(i.depthTexture,0):oe(i.depthTexture,0);let u=c.__webglTexture,d=tt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(i.maxSamples,e.samples)}function rt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function z(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(hr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&d(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):at(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&d(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=F,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&rt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=tt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ue(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),S(a)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(et.length=0,et.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&et.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?M(t):ee(t))}_.clear(),p.clear()}}function gf(e,t){return{convert:function(n,r=``){let i,a=hr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var _f=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ep=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,tp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new i({vertexShader:_f,fragmentShader:ep,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new v(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},np=class extends re{constructor(e,n){super();let r=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,f=null,p=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,v=new tp,y={},b=n.getContextAttributes(),x=null,S=null,C=[],T=[],E=new ar,D=null,O=null,k=new ee;k.viewport=new ft;let A=new ee;A.viewport=new ft;let j=[k,A],N=new fn,te=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ht,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ht,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ht,C[e]=t),t.getHandSpace()};function re(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){i.removeEventListener(`select`,re),i.removeEventListener(`selectstart`,re),i.removeEventListener(`selectend`,re),i.removeEventListener(`squeeze`,re),i.removeEventListener(`squeezestart`,re),i.removeEventListener(`squeezeend`,re),i.removeEventListener(`end`,ie),i.removeEventListener(`inputsourceschange`,P);for(let e=0;e<C.length;e++){let t=T[e];t!==null&&(T[e]=null,C[e].disconnect(t))}te=null,ne=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),m=null,p=null,f=null,i=null,S=null,I.stop(),r.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&d(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,r.isPresenting===!0&&d(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(i,n)),f},this.getFrame=function(){return h},this.getSession=function(){return i},this.setSession=async function(u){if((i=u)!==null){if(x=e.getRenderTarget(),i.addEventListener(`select`,re),i.addEventListener(`selectstart`,re),i.addEventListener(`selectend`,re),i.addEventListener(`squeeze`,re),i.addEventListener(`squeezestart`,re),i.addEventListener(`squeezeend`,re),i.addEventListener(`end`,ie),i.addEventListener(`inputsourceschange`,P),b.xrCompatible!==!0&&await n.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,o=null,s=null;b.depth&&(s=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,r=b.stencil?tn:M,o=b.stencil?_t:pn);let c={colorFormat:n.RGBA8,depthFormat:s,scaleFactor:a};f=this.getBinding(),p=f.createProjectionLayer(c),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new gt(p.textureWidth,p.textureHeight,{format:w,type:un,depthTexture:new t(p.textureWidth,p.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let t={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(i,n,t),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new gt(m.framebufferWidth,m.framebufferHeight,{format:w,type:un,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),I.setContext(i),I.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),N.near=A.near=k.near=t,N.far=A.far=k.far=n,(te!==N.near||ne!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,ne=N.far),N.layers.mask=e.layers.mask|6,k.layers.mask=N.layers.mask&-5,A.layers.mask=N.layers.mask&-3;let r=e.parent,a=N.cameras;ae(N,r);for(let e=0;e<a.length;e++)ae(a[e],r);N.projectionMatrix.copy(k.projectionMatrix),N.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,N,r)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=fe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(p!==null||m!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(e){return y[e]};let F=null,I=new ti;I.setAnimationLoop(function(t,n){if(u=n.getViewerPose(l||o),h=n,u!==null){let t=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let n=!1;t.length!==N.cameras.length&&(N.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(m!==null)a=m.getViewport(i);else{let t=f.getViewSubImage(p,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[r];o===void 0&&(o=new ee,o.layers.enable(r),o.viewport=new ft,j[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),n===!0&&N.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&g){f=r.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),f=r.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new _,y[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=T[e],r=C[e];t!==null&&r!==void 0&&r.update(t,n,l||o)}F&&F(t,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),h=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},rp=new cr,ip=new z;ip.set(-1,0,0,0,1,0,0,0,1);function ap(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(rp.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ip),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function c(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,s(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,s,l,u,d){s.isNodeMaterial?s.uniformsNeedUpdate=!1:s.isMeshBasicMaterial?r(e,s):s.isMeshLambertMaterial?(r(e,s),s.envMap&&(e.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(r(e,s),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,s)):s.isMeshPhongMaterial?(r(e,s),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,s),s.envMap&&(e.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(r(e,s),o(e,s),s.isMeshPhysicalMaterial&&c(e,s,d)):s.isMeshMatcapMaterial?(r(e,s),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,s)):s.isMeshDepthMaterial?r(e,s):s.isMeshDistanceMaterial?(r(e,s),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,s)):s.isMeshNormalMaterial?r(e,s):s.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,s),s.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,s)):s.isPointsMaterial?i(e,s,l,u):s.isSpriteMaterial?a(e,s):s.isShadowMaterial?(e.color.value.copy(s.color),e.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function op(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=p(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=p(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?d(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):d(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function m(t){let n=t.target;n.removeEventListener(`dispose`,m),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(f(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,m));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var sp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cp=null;function lp(){return cp===null&&(cp=new l(sp,16,16,ue,he),cp.name=`DFG_LUT`,cp.minFilter=lt,cp.magFilter=lt,cp.wrapS=nt,cp.wrapT=nt,cp.generateMipmaps=!1,cp.needsUpdate=!0),cp}var up=class{constructor(e={}){let{canvas:t=sr(),context:i=null,depth:a=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:g=!1,outputBufferType:_=un}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<`u`&&i instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=i.getContextAttributes().alpha}else v=s;let y=_,b=new Set([et,m,n]),x=new Set([un,pn,an,_t,tr,ct]),S=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,D=null,O=[],k=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ee=!1,M=null,N=null,te=null,ne=null;this._outputColorSpace=E;let re=0,ie=0,P=null,ae=-1,oe=null,F=new ft,I=new ft,se=null,ce=new G(0),le=0,ue=t.width,L=t.height,R=1,de=null,fe=null,me=new ft(0,0,ue,L),ge=new ft(0,0,ue,L),_e=!1,tt=new r,nt=new pe,rt=!1,z=!1,it=new cr,ot=new B,st=new ft,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return P===null?R:1}let V=i;function pt(e,n){return t.getContext(e,n)}let mt,ht,H,en,U,W,tn,nn,rn,sn,ln,dn,fn,mn,hn,gn,_n,er,nr,rr,ir,ar,or;try{let e={alpha:!0,depth:a,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fr,!1),t.addEventListener(`webglcontextrestored`,pr,!1),t.addEventListener(`webglcontextcreationerror`,mr,!1),V===null){let t=`webgl2`;if((V=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}lr()}catch(e){throw t.removeEventListener(`webglcontextlost`,fr,!1),t.removeEventListener(`webglcontextrestored`,pr,!1),t.removeEventListener(`webglcontextcreationerror`,mr,!1),at(`WebGLRenderer: `+e.message),e}function lr(){mt=new eo(V),mt.init(),ir=new gf(V,mt),ht=new ra(V,mt,e,ir),H=new mf(V,mt),ht.reversedDepthBuffer&&g&&H.buffers.depth.setReversed(!0),N=V.createFramebuffer(),te=V.createFramebuffer(),ne=V.createFramebuffer(),en=new ro(V),U=new dd,W=new hf(V,mt,H,U,ht,ir,en),tn=new _a(j),nn=new ni(V),ar=new ta(V,nn),rn=new to(V,nn,en,ar),sn=new ao(V,rn,nn,ar,en),er=new io(V,ht,W),hn=new ia(U),ln=new ud(j,tn,mt,ht,ar,hn),dn=new ap(j,U),fn=new hd,mn=new af(mt),_n=new ea(j,tn,H,sn,v,l),gn=new pf(j,sn,ht),or=new op(V,en,ht,H),nr=new na(V,mt,en),rr=new no(V,mt,en),en.programs=ln.programs,j.capabilities=ht,j.extensions=mt,j.properties=U,j.renderLists=fn,j.shadowMap=gn,j.state=H,j.info=en}y!==1009&&(A=new so(y,t.width,t.height,c,a,o));let dr=new np(j,V);this.xr=dr,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(e){e!==void 0&&e!==R&&(R=e,this.setSize(ue,L,!1))},this.getSize=function(e){return e.set(ue,L)},this.setSize=function(e,n,r=!0){dr.isPresenting?d(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,L=n,t.width=Math.floor(e*R),t.height=Math.floor(n*R),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*R,L*R).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,L=n,R=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)at(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){d(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),H.viewport(F.copy(me).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),H.scissor(I.copy(ge).multiplyScalar(dt()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){H.setScissorTest(_e=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(_n.getClearColor())},this.setClearColor=function(){_n.setClearColor(...arguments)},this.getClearAlpha=function(){return _n.getClearAlpha()},this.setClearAlpha=function(){_n.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=b.has(t)}if(e){let e=P.texture.type,t=x.has(e),n=_n.getClearColor(),r=_n.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,V.clearBufferuiv(V.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,V.clearBufferiv(V.COLOR,0,C))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fr,!1),t.removeEventListener(`webglcontextrestored`,pr,!1),t.removeEventListener(`webglcontextcreationerror`,mr,!1),A!==null&&A.dispose(),_n.dispose(),fn.dispose(),mn.dispose(),W.dispose(),U.dispose(),tn.dispose(),sn.dispose(),rn.dispose(),ar.dispose(),or.dispose(),ln.dispose(),dr.dispose(),dr.removeEventListener(`sessionstart`,ei),dr.removeEventListener(`sessionend`,q),ri.stop()};function fr(e){e.preventDefault(),ur(`WebGLRenderer: Context Lost.`),ee=!0}function pr(){ur(`WebGLRenderer: Context Restored.`),ee=!1;let e=en.autoReset,t=gn.enabled,n=gn.autoUpdate,r=gn.needsUpdate,i=gn.type;lr(),en.autoReset=e,gn.enabled=t,gn.autoUpdate=n,gn.needsUpdate=r,gn.type=i}function mr(e){at(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gr(e){let t=e.target;t.removeEventListener(`dispose`,gr),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){ln.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ln.releaseShaderCache(e)})(e),U.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=J(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ar.setup(i,r,s,n,c);let h,g=nr;if(c!==null&&(h=nn.get(c),(g=rr).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*dt()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*dt()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nn.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function K(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),rt===!0&&hn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ui(e,t,r),e.side=0,e.needsUpdate=!0,ui(e,t,r),e.side=2):ui(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),D=mn.get(n),D.init(t),k.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights(),M!==null&&M.updateLights(D.state.lightsArray),z=this.localClippingEnabled,(rt=hn.init(this.clippingPlanes,z))===!0&&hn.setGlobalState(this.clippingPlanes,t),M!==null&&gn.render(D.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];K(o,n,t,e),r.add(o)}else K(i,n,t,e),r.add(i)}}),D=k.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _r=null;function ei(){ri.stop()}function q(){ri.start()}let ri=new ti;ri.setAnimationLoop(function(e){_r&&_r(e)}),typeof self<`u`&&ri.setContext(self),this.setAnimationLoop=function(e){_r=e,dr.setAnimationLoop(e),e===null?ri.stop():ri.start()},dr.addEventListener(`sessionstart`,ei),dr.addEventListener(`sessionend`,q),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){at(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;M!==null&&M.renderStart(e,t);let n=dr.enabled===!0&&dr.isPresenting===!0,r=A!==null&&(P===null||n)&&A.begin(j,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dr.enabled===!0&&dr.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(dr.cameraAutoUpdate===!0&&dr.updateCamera(t),t=dr.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,P),D=mn.get(e,k.length),D.init(t),D.state.textureUnits=W.getTextureUnits(),k.push(D),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(it,cn,t.reversedDepth),z=this.localClippingEnabled,rt=hn.init(this.clippingPlanes,z),T=fn.get(e,O.length),T.init(),O.push(T),this.info.render.frame++,dr.enabled===!0&&dr.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&ii(e,t,-1/0,j.sortObjects)}ii(e,t,0,j.sortObjects),T.finish(),M!==null&&M.updateLights(D.state.lightsArray),j.sortObjects===!0&&T.sort(de,fe),(ut=dr.enabled===!1||dr.isPresenting===!1||dr.hasDepthSensing()===!1)&&_n.addToRenderList(T,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&hn.beginShadows();let i=D.state.shadowsArray;if(gn.render(i,e,t),rt===!0&&hn.endShadows(),(r&&A.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)oi(n,r,e,i[t]);ut&&_n.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ai(T,e,n,n.viewport)}}else r.length>0&&oi(n,r,e,t),ut&&_n.render(e),ai(T,e,t)}P!==null&&ie===0&&(W.updateMultisampleRenderTarget(P),W.updateRenderTargetMipmap(P)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),ar.resetDefaultState(),ae=-1,oe=null,k.pop(),k.length>0?(D=k[k.length-1],W.setTextureUnits(D.state.textureUnits),rt===!0&&hn.setGlobalState(j.clippingPlanes,D.state.camera)):D=null,O.pop(),T=O.length>0?O[O.length-1]:null,M!==null&&M.renderEnd()};function ii(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=sn.update(e),a=e.material;a.visible&&T.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=sn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,st.z,s,t)}}else a.visible&&T.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ii(i[e],t,n,r)}function ai(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),rt===!0&&hn.setGlobalState(j.clippingPlanes,n),r&&H.viewport(F.copy(r)),i.length>0&&si(i,t,n),a.length>0&&si(a,t,n),o.length>0&&si(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function oi(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new gt(1,1,{generateMipmaps:!0,type:e?he:un,minFilter:on,samples:Math.max(4,ht.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:hr.workingColorSpace})}let i=D.state.transmissionRenderTarget[r.id],a=r.viewport||F;i.setSize(a.z*j.transmissionResolutionScale,a.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(i),j.getClearColor(ce),(le=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),ut&&_n.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),rt===!0&&hn.setGlobalState(j.clippingPlanes,r),si(e,n,r),W.updateMultisampleRenderTarget(i),W.updateRenderTargetMipmap(i),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ci(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(i),W.updateRenderTargetMipmap(i))}j.setRenderTarget(s,c,l),j.setClearColor(ce,le),d!==void 0&&(r.viewport=d),j.toneMapping=u}function si(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ci(o,t,n,s,l,c)}}function ci(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function li(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ui(e,t,n){t.isScene!==!0&&(t=lt);let r=U.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=ln.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=ln.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pi(e,s),d}else s.uniforms=ln.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,j),d=ln.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=hn.uniform),pi(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=li(D.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function di(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ui(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function fi(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_l.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pi(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function J(e,t,n,r,i){t.isScene!==!0&&(t=lt),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?j.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:hr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=D.state.lights;if(rt===!0&&(z===!0||e!==oe)){let t=e===oe&&r.id===ae;hn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==hn.numPlanes||v.numIntersection!==hn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===li(D.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?di(r,t,i,s,h):ui(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let C=!1,T=!1,E=!1,O=S.getUniforms(),k=v.uniforms;if(H.useProgram(S.program)&&(E=T=C=!0),r.id!==ae&&(ae=r.id,T=!0),C||oe!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(V,`projectionMatrix`,e.projectionMatrix),O.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(V,ot.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&O.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,E=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(V,`sunShadowMap`,y.state.sunShadowMap,W),y.state.directionalShadowMap.length>0&&O.setValue(V,`directionalShadowMap`,y.state.directionalShadowMap,W),y.state.spotShadowMap.length>0&&O.setValue(V,`spotShadowMap`,y.state.spotShadowMap,W),y.state.pointShadowMap.length>0&&O.setValue(V,`pointShadowMap`,y.state.pointShadowMap,W)),i.isSkinnedMesh){O.setOptional(V,i,`bindMatrix`),O.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(V,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(O.setOptional(V,i,`batchingTexture`),O.setValue(V,`batchingTexture`,i._matricesTexture,W),O.setOptional(V,i,`batchingIdTexture`),O.setValue(V,`batchingIdTexture`,i._indirectTexture,W),O.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(V,`batchingColorTexture`,i._colorsTexture,W));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&er.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=lp()),T){if(O.setValue(V,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&mi(k,E),a&&r.fog===!0&&dn.refreshFogUniforms(k,a),dn.refreshMaterialUniforms(k,r,R,L,D.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of D.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}_l.upload(V,fi(v),k,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_l.upload(V,fi(v),k,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(V,`center`,i.center),O.setValue(V,`modelViewMatrix`,i.modelViewMatrix),O.setValue(V,`normalMatrix`,i.normalMatrix),O.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];or.update(n,S),or.bind(n,S)}}return S}function mi(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),I.copy(e.scissor),se=e.scissorTest,H.viewport(F),H.scissor(I),H.setScissorTest(se),ae=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),I.copy(e.scissor),se=e.scissorTest}else F.copy(me).multiplyScalar(R).round(),I.copy(ge).multiplyScalar(R).round(),se=_e;if(n!==0&&(r=N),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(F),H.scissor(I),H.setScissorTest(se),i){let r=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function hi(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){at(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=hi(o);if(u.__formatReadable===!1){at(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){at(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,ir.convert(c),ir.convert(l),a)}finally{H.bindFramebuffer(V.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let f=hi(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,ir.convert(u),ir.convert(d),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(V.READ_FRAMEBUFFER,o);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await h(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(p),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),H.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ir.convert(t.format),_=ir.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,te),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){re=0,ie=0,P=null,H.reset(),ar.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=hr._getDrawingBufferColorSpace(e),t.unpackColorSpace=hr._getUnpackColorSpace()}},dp=class extends ei{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new rn;e.deleteAttribute(`uv`);let t=new R({side:1}),n=new R,r=new x(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new K(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new ge(e,n,6),o=new W;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new K(e,fp(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new K(e,fp(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new K(e,fp(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new K(e,fp(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new K(e,fp(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new K(e,fp(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fp(e){return new c({color:0,emissive:0xffffff,emissiveIntensity:e})}var pp={shell:`Meshy`},mp=q.shadowmap_pars_fragment.replace(/float phi = interleavedGradientNoise\([^;]*;/,`const float phi = 0.6;`).replace(/shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample[\s\S]*?\) \* 0\.2;/,`shadow = 0.0; for (int i = 0; i < 16; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 16, phi) * radius, shadowCoord.z)); shadow /= 16.0;`);mp.includes(`const float phi = 0.6`)&&mp.includes(`i < 16`)&&(q.shadowmap_pars_fragment=mp);function hp(e){let t=e*0x9e3779b1+0x7f4a7c15>>>0,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296};for(let e=0;e<8;e++)n();return n.normal=()=>Math.sqrt(-2*Math.log(1-n()))*Math.cos(2*Math.PI*n()),n.range=(e,t)=>e+(t-e)*n(),n}var gp=(e,t)=>[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]],_p=(e,t=18,n=0,r=0)=>Array.from({length:t},(i,a)=>[n+e*Math.cos(a/t*2*Math.PI),r+e*Math.sin(a/t*2*Math.PI)]),em=(e,t,n)=>e.map(([e,r])=>[e+t,r+n]),tm=(e,t,n)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,i])=>em(gp(2*n,2*n),r*(e/2-n),i*(t/2-n))),nm={wall:.02,door:.04,clay:.03,wood:.05,cloth:.4,leaf:.75},rm={bed:{name:`Bed`,size:[1.5,.95],outlines:[gp(1.5,.95)],stuff:[`cloth`,`wood`,`cloth`,`wood`]},sofa:{name:`Sofa`,size:[1.45,.66],outlines:[gp(1.45,.66)],stuff:[`cloth`]},corner:{name:`Corner sofa`,size:[1.35,1.2],outlines:[[[-.675,-.6],[.675,-.6],[.675,-.04],[-.115,-.04],[-.115,.6],[-.675,.6]]],stuff:[`cloth`]},shelf:{name:`Bookcase`,size:[1,.3],outlines:[gp(1,.3)],stuff:[`wood`]},chest:{name:`Chest`,size:[.7,.42],outlines:[gp(.7,.42)],stuff:[`wood`]},table:{name:`Table`,size:[1.3,.85],outlines:tm(1.3,.85,.035),stuff:[`wood`]},chair:{name:`Chair`,size:[.42,.42],outlines:tm(.42,.42,.02),stuff:[`wood`]},stool:{name:`Round seat`,size:[.52,.52],round:!0,outlines:[_p(.26)],stuff:[`cloth`]},plant:{name:`Plant`,size:[.34,.34],round:!0,outlines:[_p(.17,14)],stuff:[`clay`,`leaf`,`leaf`,`clay`,`clay`,`leaf`,`leaf`,`clay`,`clay`,`leaf`,`leaf`,`leaf`,`clay`,`clay`]},rug:{name:`Rug`,size:[1.6,1.1],rug:!0,outlines:[]}},im=(e,{x:t,y:n,a:r,k:i=1})=>{let a=i*Math.cos(r),o=i*Math.sin(r);return e.map(([e,r])=>[t+a*e-o*r,n+o*e+a*r])};function am(e){let t=[],n=(e,n,r,i)=>e.forEach((a,o)=>{let s=e[(o+1)%e.length];t.push({ax:a[0],ay:a[1],bx:s[0],by:s[1],id:n,part:r,stuff:i[o%i.length]})});return n(sm(e),-1,0,[`wall`,`wall`,`door`,...Array(9).fill(`wall`)]),e.things.forEach((e,t)=>rm[e.kind].outlines.forEach((r,i)=>n(im(r,e),t,i,rm[e.kind].stuff))),t}var om={half:.4,deep:.12};function sm({w:e,d:t,notch:n,door:r}){let i=[[0,0],[r.x-om.half,0],[r.x-om.half,-om.deep],[r.x+om.half,-om.deep],[r.x+om.half,0],[e,0]];if(!n)return[...i,[e,t],[0,t]];let[a,o]=n;return[...i,[e,t-o],[e-a,t-o],[e-a,t],[0,t]]}function cm(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}var lm=(e,t=0)=>{let[n,r]=rm[e.kind].size;return im(gp(n+2*t,r+2*t),e)};function um(e,t){for(let n of[e,t])for(let r=0;r<n.length;r++){let[i,a]=n[r],[o,s]=n[(r+1)%n.length],c=s-a,l=i-o,u=e=>{let t=1e9,n=-1e9;for(let[r,i]of e){let e=r*c+i*l;t=Math.min(t,e),n=Math.max(n,e)}return[t,n]},[d,f]=u(e),[p,m]=u(t);if(f<=p||m<=d)return!0}return!1}function dm(e,t,n=e.things){let r=lm(t),i=sm(e),a=rm[t.kind].rug;if(!r.every(([t,n])=>cm(i,Math.min(Math.max(t,.001),e.w-.001),Math.min(Math.max(n,.001),e.d-.001))&&t>-.004&&n>-.004&&t<e.w+.004&&n<e.d+.004))return!1;if(e.notch){let[t,n]=e.notch;if(!um(r,[[e.w-t+.004,e.d-n+.004],[e.w,e.d-n+.004],[e.w,e.d],[e.w-t+.004,e.d]]))return!1}if(a)return!n.some(e=>e!==t&&rm[e.kind].rug&&!um(r,lm(e)));let{x:o,y:s,a:c}=e.door;return um(r,im(gp(.75,.6),{x:o+.3*Math.cos(c),y:s+.3*Math.sin(c),a:c}))?!n.some(e=>e!==t&&!rm[e.kind].rug&&!um(r,lm(e,-.004))):!1}var fm=()=>({w:4.8,d:3.7,notch:[.9,.7],door:{x:1.05,y:.16,a:Math.PI/2},things:[]}),pm=e=>+e.range(.92,1.08).toFixed(3),mm=()=>({...fm(),things:[{kind:`bed`,x:.76,y:3.2,a:0},{kind:`shelf`,x:2.6,y:3.54,a:Math.PI},{kind:`sofa`,x:4.46,y:1.55,a:Math.PI/2},{kind:`table`,x:2.55,y:1.95,a:.35},{kind:`chair`,x:1.62,y:1.3,a:.6},{kind:`plant`,x:.24,y:1.75,a:0},{kind:`rug`,x:3.95,y:.6,a:0}]}),hm=(e,t,n)=>({...fm(),w:e,d:t,notch:null,things:n.map(([e,t,n,r=0])=>({kind:e,x:t,y:n,a:r}))}),gm=Math.PI/2,_m=[{line:`A waiting room. Turn off the light.`,room:()=>hm(3.7,3.1,[[`chair`,.24,1,-gm],[`chair`,.24,1.55,-gm],[`chair`,.24,2.1,-gm],[`chair`,3.46,1,gm],[`chair`,3.46,1.55,gm],[`chair`,3.46,2.1,gm],[`table`,1.85,1.6,0],[`plant`,1.85,2.9,0]])},{line:`Nothing at all. Turn off the light.`,room:()=>fm()},{line:`A greenhouse. Turn off the light.`,room:()=>hm(4.2,3.3,[[`plant`,.5,2.9],[`plant`,1.35,2.95],[`plant`,2.3,2.85],[`plant`,3.3,3],[`plant`,3.85,1.9],[`plant`,3.8,.7],[`plant`,.3,1.4],[`stool`,2.1,1.6]])},{line:`A room with three beds. Turn off the light.`,room:()=>hm(4.6,3.3,[[`bed`,.8,2.8,0],[`bed`,3.8,2.8,0],[`bed`,3.75,.6,Math.PI],[`chest`,2.3,3.07,Math.PI],[`rug`,1.9,1.5,0]])}];function eh(e,t=!1){let n=hp(e*57+13),r=hp(e*91+3),i=fm(),a=Object.keys(rm),o=5+Math.floor(r()*4);for(let e=0;i.things.length<o&&e<500;e++){let e=a[Math.floor(r()*a.length)],o={kind:e,x:r.range(0,i.w),y:r.range(0,i.d),a:Math.floor(r()*8)*Math.PI/4};t&&e!==`rug`&&(o.k=pm(n)),e===`rug`&&i.things.some(e=>e.kind===`rug`)||dm(i,o)&&i.things.push(o)}return i}var th=.115,nh=.17,rh=.035,ih=.42,ah=[8,25,44,66,90,118].flatMap(e=>[e*Math.PI/180,-e*Math.PI/180]),oh=1.1,sh=.5*oh*th*th*1.3,ch=9.81,lh=8,uh=1/60,dh=class e{constructor(e,t,n=hp(1)){this.skin=n,this.firm=e.things.map(()=>Math.exp(.2*n.normal())),this.met=new Set,this.room=e,this.edges=am(e),this.rand=t,Object.assign(this,{x:e.door.x,y:e.door.y,a:e.door.a,vx:0,vy:0,w:0,wl:0,wr:0,t:0,bumps:0}),this.rl=rh*(1+t.range(-.0021,.0021)),this.rr=rh*(1+t.range(-.0021,.0021)),this.rugs=e.things.filter(e=>rm[e.kind].rug).map(e=>({poly:im([[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([e,t])=>[e*rm.rug.size[0],t*rm.rug.size[1]]),e),nap:e.a}))}step(e,t){let n=uh/lh,r=0,i=0,a=oh*ch*.45;for(let o=0;o<lh;o++){this.wl+=(e/rh-this.wl)*Math.min(1,n*25),this.wr+=(t/rh-this.wr)*Math.min(1,n*25),r+=this.wl*n,i+=this.wr*n;let o=Math.cos(this.a),s=Math.sin(this.a),c=-.35*this.vx,l=-.35*this.vy,u=0;for(let e of[1,-1]){let t=-s*e*nh/2,n=o*e*nh/2,r=e>0?this.wl*this.rl:this.wr*this.rr,i=this.vx-this.w*n-r*o,d=this.vy+this.w*t-r*s,f=.75,p=this.rugs.find(e=>cm(e.poly,this.x+t,this.y+n));if(p){f=.4;let e=.03*Math.abs(r);i-=e*Math.cos(p.nap),d-=e*Math.sin(p.nap)}let m=Math.hypot(i,d),h=-f*a/Math.max(m,.035);c+=h*i,l+=h*d,u+=t*h*d-n*h*i}this.vx+=c/oh*n,this.vy+=l/oh*n,this.w+=u/sh*n,this.x+=this.vx*n,this.y+=this.vy*n,this.a+=this.w*n;for(let e of this.edges){let t=e.bx-e.ax,n=e.by-e.ay,r=Math.max(0,Math.min(1,((this.x-e.ax)*t+(this.y-e.ay)*n)/(t*t+n*n))),i=this.x-e.ax-r*t,a=this.y-e.ay-r*n,o=Math.hypot(i,a);if(o<.115&&o>1e-6){let e=(this.vx*i+this.vy*a)/o;this.x+=i/o*(th-o),this.y+=a/o*(th-o),e<0&&(this.vx-=e*i/o,this.vy-=e*a/o,e<-.03&&(this.bumps++,this.knock={a:Math.atan2(-a,-i)-this.a,v:-e}))}}}return this.t+=uh,[r,i]}static angle(e,t){return ah[e]+(e%2?-1:1)*.16*Math.sin(t*2*Math.PI*2.1+e*.35)}feel(){return ah.map((t,n)=>{let r=e.angle(n,this.t),i=this.a+r,a=Math.cos(i),o=Math.sin(i),s=ih,c=!1,l=-1;for(let e=0;e<this.edges.length;e++){let t=this.edges[e],n=t.bx-t.ax,r=t.by-t.ay,i=a*r-o*n;if(Math.abs(i)<1e-9)continue;let u=t.ax-this.x,d=t.ay-this.y,f=(u*r-d*n)/i,p=(u*o-d*a)/i;f>0&&f<s&&p>=0&&p<=1&&(s=f,c=!0,l=e)}c&&this.met.add(l);let u=this.edges[l],d=ih-s;return{give:c?Math.min(.95,nm[u.stuff]*(u.id<0?1:this.firm[u.id]))+.08/(d+.05)*this.skin.normal():0,press:d,stuff:u?.stuff,angle:r+.012*this.rand.normal(),dist:c?s+.004*this.rand.normal():ih,hit:c,of:l}})}},fh=(e,t,n)=>{let r=Math.cos(e.a),i=Math.sin(e.a);return[e.x+r*t-i*n,e.y+i*t+r*n]},ph=(e,t,n)=>{let r=n.bx-n.ax,i=n.by-n.ay,a=Math.max(0,Math.min(1,((e-n.ax)*r+(t-n.ay)*i)/(r*r+i*i)));return Math.hypot(e-n.ax-a*r,t-n.ay-a*i)};function mh(e,t){let n=0,r=0,i=0,a=e.reduce((e,t)=>e+t[0],0)/e.length,o=e.reduce((e,t)=>e+t[1],0)/e.length;for(let s=0;s<25;s++){let s=[[1e-6,0,0],[0,1e-6,0],[0,0,1e-6]],c=[0,0,0],l=Math.cos(n),u=Math.sin(n);for(let[n,d]of e){let e=l*(n-a)-u*(d-o),f=u*(n-a)+l*(d-o),p=a+r+e,m=o+i+f,h=1e9,g=0,_=0;for(let e of t){let t=e.bx-e.ax,n=e.by-e.ay,r=Math.max(0,Math.min(1,((p-e.ax)*t+(m-e.ay)*n)/(t*t+n*n))),i=p-e.ax-r*t,a=m-e.ay-r*n,o=i*i+a*a;o<h&&(h=o,g=i,_=a)}let v=Math.sqrt(h);if(v<1e-6)continue;let y=1/(1+h/.01),b=[g/v,_/v,(-g*f+_*e)/v];for(let e=0;e<3;e++){c[e]+=y*b[e]*v;for(let t=0;t<3;t++)s[e][t]+=y*b[e]*b[t]}}let d=s.map((e,t)=>[...e,c[t]]);for(let e=0;e<3;e++)for(let t=0;t<3;t++)if(t!==e){let n=d[t][e]/d[e][e];for(let r=e;r<4;r++)d[t][r]-=n*d[e][r]}let f=[d[0][3]/d[0][0],d[1][3]/d[1][1],d[2][3]/d[2][2]];if(r-=f[0],i-=f[1],n-=f[2],Math.hypot(...f)<1e-4)break}let s=Math.cos(n),c=Math.sin(n);return Object.assign(e=>[a+r+s*(e[0]-a)-c*(e[1]-o),o+i+c*(e[0]-a)+s*(e[1]-o)],{a:n,x:r,y:i})}function hh(e,t,n,r,i=!1,a=new Set(n.map(e=>e.of))){let o=n.map(t=>{let n=r(t.n),i=Math.cos(n.a),a=Math.sin(n.a);return fh(e.door,n.x+i*t.lx-a*t.ly,n.y+a*t.lx+i*t.ly)});i&&(o=o.map(mh(o,t)));let s=o.map(([e,n])=>Math.min(...t.map(t=>ph(e,n,t)))).sort((e,t)=>e-t),c=e=>s[Math.min(s.length-1,Math.floor(e*s.length))]??9,l=new Map;for(let[e,t]of o){let n=`${Math.floor(e/.1)},${Math.floor(t/.1)}`;(l.get(n)??l.set(n,[]).get(n)).push([e,t])}let u=(e,t)=>{let n=Math.floor(e/.1),r=Math.floor(t/.1);for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++)for(let o of l.get(`${n+i},${r+a}`)??[])if(Math.hypot(o[0]-e,o[1]-t)<.1)return!0;return!1},d=new Map,f=0,p=0;for(let e of t){let t=Math.hypot(e.bx-e.ax,e.by-e.ay),n=Math.max(1,Math.round(t/.05));for(let r=0;r<n;r++){let i=(r+.5)/n,a=u(e.ax+i*(e.bx-e.ax),e.ay+i*(e.by-e.ay)),o=d.get(e.id)??d.set(e.id,[0,0]).get(e.id);o[1]+=t/n,f+=t/n,a&&(o[0]+=t/n,p+=t/n)}}let m=new Map;t.forEach(e=>(m.get(e.id)??m.set(e.id,[]).get(e.id)).push(e));let h=o.map(([e,r],i)=>Math.min(...m.get(t[n[i].of].id).map(t=>ph(e,r,t)))).sort((e,t)=>e-t),g=e=>[...a].filter(n=>t[n].id===e),_=e.things.map((e,n)=>({met:g(n).length,parts:new Set(g(n).map(e=>t[e].part)).size,kind:e.kind,felt:d.has(n)?d.get(n)[0]/d.get(n)[1]:null}));return{median:c(.5),p95:c(.95),max:c(1),own:h.reduce((e,t)=>e+t,0)/h.length,own95:h[Math.min(h.length-1,Math.floor(.95*h.length))],mean:s.reduce((e,t)=>e+t,0)/s.length,coverage:p/f,things:_,points:o.length}}var gh=.04,_h=.34,eg=26400,tg=(e,t,n)=>(n=Math.max(0,Math.min(1,(n-e)/(t-e))))*n*(3-2*n),ng=`
  uniform sampler2D uPins, uSoft; varying vec2 vSoft; uniform float uTime; uniform vec4 uWay; uniform vec2 uClear; attribute vec2 cell; attribute float dice; varying vec3 vPin; varying float vUp;
`,rg=`
  vec4 pin = texture2D(uPins, cell); float tall = pin.r;
  { // whoever looks at the machine looks over the pins: those in the way are drawn shorter, as far as the line of sight allows. Its map stays as it is
    vec2 way = uWay.zw - uWay.xy, gone = (modelMatrix * vec4(offset, 1.0)).xz - uWay.xy; float far = max(length(way), 0.01), s = dot(gone, way) / far, side = abs(gone.x * way.y - gone.y * way.x) / far;
    float wide = 0.05 + 0.13 * clamp(1.0 - s / far, 0.0, 1.0), cut = uClear.y * smoothstep(wide + 0.09, wide, side) * smoothstep(0.03, 0.11, s) * step(s, far + 0.3);
    tall = mix(tall, min(tall, 0.018 + max(0.0, s - 0.09) / far * uClear.x * 0.8), cut); }
  float shake = pin.a * sin(uTime * (17.0 + dice * 9.0) + dice * 40.0);
  transformed.y = position.y * max(tall, 0.0) + step(0.5, position.y) * shake * 0.02 * step(0.02, tall);
  transformed.xz *= step(0.004, tall) * mix(0.8, 1.0, dice);
  transformed.x += shake * 0.012 * position.y;
  vSoft = texture2D(uSoft, cell).rg; vPin = vec3(pin.g, pin.b, dice); vUp = position.y;
`,ig=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,ag=(e,t,n,r=[1,1],i=!0)=>{let a=Object.assign(document.createElement(`canvas`),{width:e,height:t});n(a.getContext(`2d`),e,t);let o=new mn(a);return i&&(o.colorSpace=E),o.wrapS=o.wrapT=U,o.repeat.set(1/r[0],1/r[1]),o.anisotropy=8,o},og=(e,t,n)=>{let r=ag(e,t,n);return r.wrapS=r.wrapT=nt,r},sg=e=>{let t;return()=>t??=e()},cg=sg(()=>{let e=ig(5),t=e=>(t,n,r)=>{let i=ig(77);for(let a=0;a<14;a++){let o=-i()*600,s=r/14;for(;o<n+600;){let r=420+i()*420,c=i(),l=i();t.fillStyle=e?`hsl(${26+l*7} ${34+c*10}% ${41+c*11}%)`:`hsl(0 0% ${46+c*8}%)`;for(let e of[0,-n])t.fillRect(o+e,a*s,r,s);for(let c=0;c<9;c++){let c=a*s+i()*s,l=i()*7-3.5,u=i()*7-3.5;t.strokeStyle=e?`rgba(70,36,14,${.05+i()*.1})`:`rgba(0,0,0,${.1+i()*.15})`,t.lineWidth=.6+i()*1.6;for(let e of[0,-n])t.beginPath(),t.moveTo(o+e,c),t.bezierCurveTo(o+e+r*.3,c+l,o+e+r*.6,c+u,o+e+r,c),t.stroke()}if(i()>.72){let c=o+r*i(),l=a*s+s*(.3+.4*i());t.fillStyle=e?`rgba(66,32,12,.35)`:`rgba(0,0,0,.3)`;for(let e of[0,-n])t.beginPath(),t.ellipse(c+e,l,7,3.5,0,0,7),t.fill()}t.fillStyle=e?`rgba(38,18,7,.62)`:`#000`;for(let e of[0,-n])t.fillRect(o+e+r-1.5,a*s,2.4,s);o+=r}t.fillStyle=e?`rgba(38,18,7,.55)`:`#000`,t.fillRect(0,a*s,n,2.2)}};return e(),{map:ag(1024,1024,t(!0),[2.1,1.7]),bumpMap:ag(1024,1024,t(!1),[2.1,1.7],!1),bumpScale:.7}}),lg=sg(()=>ag(512,256,(e,t,n)=>{let r=ig(9);e.fillStyle=`#fff`,e.fillRect(0,0,t,n);for(let i=0;i<90;i++){let a=r()*n;e.strokeStyle=`rgba(60,30,10,${.04+r()*.13})`,e.lineWidth=.5+r()*2;for(let r of[-n,0,n])e.beginPath(),e.moveTo(0,a+r),e.bezierCurveTo(t*.3,a+r+9*Math.sin(i),t*.7,a+r-9*Math.sin(i),t,a+r),e.stroke()}},[.9,.3])),ug=sg(()=>ag(256,256,(e,t)=>{let n=ig(3);e.fillStyle=`#888`,e.fillRect(0,0,t,t);for(let t=0;t<32;t++)for(let r=0;r<32;r++){let i=((t+r)%2?190:70)+n()*50;e.fillStyle=`rgb(${i},${i},${i})`,e.fillRect(t*8+.7,r*8+.7,6.8,6.8)}},[.16,.16],!1)),dg=sg(()=>ag(256,256,(e,t)=>{e.fillStyle=`#333`,e.fillRect(0,0,t,t),e.lineCap=`round`;for(let t=0;t<8;t++)for(let n=-1;n<9;n++)e.strokeStyle=`#ddd`,e.lineWidth=11,e.beginPath(),e.moveTo(t*32+5,n*32),e.lineTo(t*32+15,n*32+24),e.moveTo(t*32+27,n*32),e.lineTo(t*32+17,n*32+24),e.stroke()},[.15,.15],!1)),fg=sg(()=>ag(256,256,(e,t)=>{let n=ig(21),r=e.createImageData(t,t);for(let e=0;e<r.data.length;e+=4){let t=110+n()*60;r.data[e]=r.data[e+1]=r.data[e+2]=t,r.data[e+3]=255}e.putImageData(r,0,0),e.globalAlpha=.5,e.filter=`blur(2px)`,e.drawImage(e.canvas,0,0)},[.5,.5],!1)),pg=new Map,mg=(e,t)=>pg.get(e)??pg.set(e,t()).get(e),Y={wood:(e,t=.55)=>mg(`w${e}`,()=>new R({color:e,roughness:t,map:lg(),bumpMap:lg(),bumpScale:.25})),cloth:(e,t=.35)=>mg(`c${e}`,()=>new dr({color:e,roughness:.95,bumpMap:ug(),bumpScale:.6,sheen:t,sheenRoughness:.5,sheenColor:new G(e).lerp(new G(0xffffff),.35),side:2})),wool:e=>mg(`k${e}`,()=>new dr({color:e,roughness:1,bumpMap:dg(),bumpScale:1.6,sheen:.4,sheenRoughness:.6,sheenColor:new G(e).lerp(new G(0xffffff),.3),side:2})),clay:e=>mg(`y${e}`,()=>new R({color:e,roughness:.9,bumpMap:fg(),bumpScale:.3})),glaze:(e,t=.25)=>mg(`g${e}`,()=>new R({color:e,roughness:t})),leaf:e=>mg(`l${e}`,()=>new R({color:e,roughness:.5,side:2})),plain:(e,t=.8,n={})=>mg(`p${e}${t}${Object.keys(n)}`,()=>new R({color:e,roughness:t,...n})),tinted:()=>mg(`tinted`,()=>new R({vertexColors:!0,roughness:.75})),glow:(e,t=2)=>mg(`e${e}`,()=>new R({color:e,emissive:e,emissiveIntensity:t})),picture:(e,t,n,r,i={})=>mg(`i${e}`,()=>new R({map:og(t,n,r),roughness:.95,...i}))};function hg(e,t,n,r,i,a,o=.03,s=0,c=10,l=null){let u=new rn(2,2,2,c,Math.max(4,c>>1),c);u.deleteAttribute(`uv`),u.deleteAttribute(`normal`),u=ln(u,1e-4);let d=u.attributes.position,f=[e/2,t/2,n/2],p=Math.min(o,...f.map(e=>e*.999)),m=new B,h=new B;for(let e=0;e<d.count;e++){m.fromBufferAttribute(d,e);let t=[m.x,m.y,m.z].map((e,t)=>{let n=1-p/f[t],r=Math.sign(e),i=Math.abs(e);return r*f[t]*(i>.8?n+(1-n)*(i-.8)/.2:i/.8*n)});h.set(...t.map((e,t)=>Math.max(-(f[t]-p),Math.min(f[t]-p,e)))),m.set(...t).sub(h),m.lengthSq()>1e-12&&m.setLength(p),m.add(h);let n=1-(m.x/f[0])**2,o=1-(m.z/f[2])**2;m.y+=s*Math.sign(m.y)*Math.max(0,n)**.7*Math.max(0,o)**.7,l&&l(m),d.setXYZ(e,m.x+r,m.y+i,m.z+a)}return u.computeVertexNormals(),u}var X=(e,t,n,r,i,a,o=.012)=>hg(e,t,n,r,i,a,o,0,5),gg=(e,t,n,r,i=e,a=0)=>new lr(i,e,t,16).translate(n,a+t/2,r),_g=(e,t=36,n=null)=>{let r=new dn(e.map(([e,t])=>new ar(e,t)),t);if(n){let e=r.attributes.position;for(let t=0;t<e.count;t++){let r=n(Math.atan2(e.getZ(t),e.getX(t)),e.getY(t));e.setX(t,e.getX(t)*r),e.setZ(t,e.getZ(t)*r)}r.computeVertexNormals()}return r};function e_(e,t=28,n=12,r=1){let i=new H(e.map(([e,t,n])=>new B(e,t,n))),a=new P(i,t,1,n),o=a.attributes.position,s=new B,c=new B;for(let a=0;a<=t;a++){let l=a/t,u=l*(e.length-1),d=Math.min(e.length-2,Math.floor(u)),f=(e[d][3]+(e[d+1][3]-e[d][3])*(u-d))*(a===0||a===t?.02:1);i.getPointAt(l,s);for(let e=0;e<=n;e++){let t=a*(n+1)+e;c.fromBufferAttribute(o,t).sub(s).multiplyScalar(f),c.y*=r,c.add(s),o.setXYZ(t,c.x,c.y,c.z)}}return a.computeVertexNormals(),a}function t_(e,t=40,n=40){let r=new v(1,1,t,n),i=r.attributes.position,a=r.attributes.uv;for(let t=0;t<i.count;t++)i.setXYZ(t,...e(a.getX(t),a.getY(t)));return r.computeVertexNormals(),r}var n_=(e,t)=>{let n=new G(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)n.toArray(i,e*3);return e.setAttribute(`color`,new ir(i,3)),e};function r_(e){(e=e.index?e.toNonIndexed():e).computeBoundingBox();let t=e.boundingBox.getSize(new B),n=t.x>=t.y&&t.x>=t.z?0:t.y>=t.z?1:2,r=e.attributes.position,i=e.attributes.normal,a=new Float32Array(r.count*2);for(let e=0;e<r.count;e+=3){let t=[0,1,2].map(t=>Math.abs(i.getComponent(e,t)+i.getComponent(e+1,t)+i.getComponent(e+2,t))),o=t[0]>t[1]&&t[0]>t[2]?0:t[1]>t[2]?1:2,[s,c]=o===n?[(o+1)%3,(o+2)%3]:[n,3-n-o];for(let t=e;t<e+3;t++)a[2*t]=r.getComponent(t,s)+o*.37,a[2*t+1]=r.getComponent(t,c)+o*.11}return e.setAttribute(`uv`,new ir(a,2)),e}function i_(e){let t=new de;for(let[n,r,i]of e){if(!r.length)continue;let e=nr(r.map(e=>{e=i?e.index?e.toNonIndexed():e:r_(e);for(let t of Object.keys(e.attributes))[`position`,`normal`,`uv`,...n.vertexColors?[`color`]:[]].includes(t)||e.deleteAttribute(t);return e})),a=new K(e,n);a.castShadow=a.receiveShadow=!0,t.add(a)}return t}var a_=new Map;function o_(e,t,n,r,i=.55){let a=.16;a_.has(e)||a_.set(e,new ot({map:og(160,160,(e,i,o)=>{e.filter=`blur(7px)`,e.fillStyle=`#000`,e.translate(i/2,o/2),e.scale(i/(t+2*a),o/(n+2*a)),r(e)}),transparent:!0,opacity:i,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));let o=new K(new v(t+2*a,n+2*a).rotateX(-Math.PI/2),a_.get(e));return o.position.y=.004,o.renderOrder=1,o}function s_(e){for(let[t,n]of[[`vertexShader`,[`color_pars_vertex`,`normal_pars_vertex`]],[`fragmentShader`,[`color_pars_fragment`,`normal_pars_fragment`]]])for(let r of n)e[t]=e[t].replace(`#include <${r}>`,q[r].replaceAll(`varying vec`,`centroid varying vec`))}var c_=new URL(`cat-a7wPxlTK.bin`,import.meta.url).href,l_=new URL(`shell-DAvMjhGf.bin`,import.meta.url).href,u_=`modulepreload`,d_=function(e,t){return new URL(e,t).href},f_={},p_={},m_=function(e){return e.pathname.endsWith(`.css`)},h_=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},g_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=d_(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=m_(i);return h_(f_,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?p_[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:u_,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete p_[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(p_[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},__=Object.assign({}),e1=Object.assign({"./cat.bin":c_,"./shell.bin":l_}),t1={bed:.56,sofa:.6,corner:.6,shelf:1.05,chest:.52,table:.62,chair:.62,stool:.31,plant:.7},n1=e=>__[`../../meshy-in/${e}.glb`],r1=e=>e1[`./${e}.bin`],i1={sofa:[0,1],stool:[0]},a1=new Map,o1=(e,t)=>a1.get(e)??a1.set(e,t()).get(e),s1=new Set,c1=e=>s1.add(e),l1=e=>o1(`glb ${e}`,async()=>{let{GLTFLoader:t}=await g_(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-FfGEbzyd.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1]),import.meta.url),{scene:n}=await new t().loadAsync(n1(e));return n.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),n});function u1(e,[t,n],r){let i=new de;i.add(e);let a=new st().setFromObject(e),o=a.getSize(new B),s=a.getCenter(new B);return e.position.set(-s.x,-a.min.y,-s.z),i.scale.set(t/o.x,Math.min(r/o.y,1.35*Math.max(t/o.x,n/o.z)),n/o.z),i}function d1(e){e=e.toNonIndexed();let t=e.attributes.position,n=e.attributes.normal,r=new Float32Array(t.count*2);for(let e=0;e<t.count;e+=3){let i=[0,1,2].map(t=>Math.abs(n.getComponent(e,t)+n.getComponent(e+1,t)+n.getComponent(e+2,t))),a=i[0]>i[1]&&i[0]>i[2]?0:i[1]>i[2]?1:2,o=a===0?2:0,s=a===1?2:1;for(let n=e;n<e+3;n++)r[2*n]=t.getComponent(n,o)+a*.37,r[2*n+1]=t.getComponent(n,s)+a*.11}return e.setAttribute(`uv`,new ir(r,2)),e}function f1(e,t){let n=e.geometry.clone(),r=n.attributes.position,i=new N,a=new Map,o=new B,s=new B,c=new B,l=new K(t.geometry,new ot({side:2})),u=.13;for(let e=0;e<r.count;e++){o.fromBufferAttribute(r,e);let t=o.toArray().map(e=>Math.round(e*2e3)).join();if(!a.has(t)){s.set(.638,Math.min(o.y,.318),o.z),c.copy(o).sub(s);let e=c.length();c.normalize(),i.set(s.clone().addScaledVector(c,u),c.clone().negate()),i.far=u;let n=i.intersectObject(l)[0],r=n?Math.max(e,u-n.distance+.006):e;a.set(t,s.addScaledVector(c,r).toArray())}r.setXYZ(e,...a.get(t))}return n.computeVertexNormals(),n}function p1(e,t){let n=r1(e);(n||n1(e))&&(n?o1(`cloth ${e}`,()=>h1(e).then(({shape:e})=>d1(e))):l1(e)).then(r=>{let i=t.children.filter(e=>e.userData.part!==void 0),a=i.filter(t=>!n||(i1[e]??[t.userData.part]).includes(t.userData.part)),o=i[0]?.material,s;if(n?(s=new K(r,o),s.castShadow=s.receiveShadow=!0):s=u1(r.clone(),rm[e].size,t1[e]),s.userData.model=!0,t.remove(...a),t.add(s),n&&e===`sofa`){let e=i.find(e=>e.userData.part===2);e&&(o1(`blanket`,()=>f1(e,s)),e.geometry=a1.get(`blanket`))}for(let e of s1)e(t)}).catch(t=>console.warn(`${e}: the model could not be used, the drawn one stays`,t))}function m1(e,t,n){let r=e.children.find(e=>e.userData.model);if(!r)return null;e.updateMatrixWorld(!0);let i=e.localToWorld(new B(t,1.5,n)),a=new N(i,new B(0,-1,0)).intersectObject(r,!0);return a.length?e.worldToLocal(a[0].point.clone()).y:null}var h1=e=>o1(`bin ${e}`,()=>fetch(r1(e)).then(e=>{if(!e.ok)throw Error(e.status);return e.arrayBuffer()}).then(e=>{let t=new DataView(e),n=t.getUint32(0,!0),r=t.getUint32(4,!0),i=Array.from({length:6},(e,n)=>t.getFloat32(8+4*n,!0)),a=new Float32Array(3*n),o=new Float32Array(3*n),s=new Uint16Array(3*r),c=new Float32Array(n),l=32+10*n+6*r,u=new ut,d=null;for(let e=0;e<n;e++){for(let n=0;n<3;n++)a[3*e+n]=i[2*n]+(i[2*n+1]-i[2*n])*t.getUint16(32+10*e+2*n,!0)/65535,o[3*e+n]=t.getInt8(32+10*e+6+n)/127;c[e]=t.getUint8(32+10*e+9)/255}for(let e=0;e<3*r;e++)s[e]=t.getUint16(32+10*n+2*e,!0);for(let[e,t,n]of[[`position`,a,3],[`normal`,o,3],[`seam`,c,1]])u.setAttribute(e,new ir(t,n));if(u.setIndex(new ir(s,1)),e.byteLength>=l+4*n){let r=new Float32Array(3*n),i=new Float32Array(n),a=new G;for(let e=0;e<n;e++)a.setRGB(...[0,1,2].map(n=>t.getUint8(l+4*e+n)/255),E).toArray(r,3*e),i[e]=t.getUint8(l+4*e+3)/255;u.setAttribute(`color`,new ir(r,3)),u.setAttribute(`bend`,new ir(i,1)),e.byteLength>l+4*n&&(d=JSON.parse(new TextDecoder().decode(new Uint8Array(e,l+4*n))))}return{shape:u,note:d}})),g1=!!r1(`shell`),_1=()=>h1(`shell`).then(({shape:e})=>e),e0=!!r1(`cat`),t0=e=>!!n1(e),n0=()=>l1(`room`),r0=2*Math.PI,i0=e=>e<0?0:e>1?1:e*e*(3-2*e),a0=(e,t,n,r,i,a,o=.016)=>t_((s,c)=>{let l=e+(t-e)*s,u=c*2-1,d=Math.sign(u),f=Math.abs(u),p=.62,m=Math.max(0,(f-p)/.38),h=Math.min(1,m/.32),g=Math.max(0,(m-.32)/.68),_=o*(Math.sin(l*31+a+d)+.6*Math.sin(l*17+a*2-d))*m**1.2,v=.007*Math.sin(l*9+a)*Math.sin(u*5+a)+.004*Math.sin(l*23+u*7);return[l+.006*Math.sin(u*11+a),m<=0?n+v:h<1?n+v*(1-h)-.045*(1-Math.cos(h*Math.PI/2)):n-.045-(n-.045-i)*g,m<=0?d*f/p*(r-.05):d*(r-.05+.045*Math.sin(h*Math.PI/2))+(h>=1?_:_*h)]},90,60),o0=(e,t,n,r=.036)=>new gn(r,20,14).scale(1,.94,1).translate(e,t,n),s0=(e,t,n,r=0)=>[_g([[0,0],[.026,0],[.03,.006],[.03,.06],[.026,.061],[.026,.045],[0,.044]],24).translate(e,t,n),new tt(.017,.0045,8,18,Math.PI).rotateZ(-Math.PI/2).translate(.029,.032,0).rotateY(r).translate(e,t,n)],c0=(e,t)=>{let n=ig(t),r=[0xa5432e,0xd9a441,3104869,0xe6d9bd,3881546,8228699,9194079,5008783,0xc77f4f],i=[];for(let[t,a,o,s,c,l]of e){let e=t;for(;e<a;){let t=.017+n()*.026,u=s*(.62+n()*.34),d=n();if(d<.1){e+=t*1.3;continue}if(e+t>a)break;let f=d>.93?.2:0,p=X(t*.94,u,c*(.78+n()*.2),0,u/2,0,.003).rotateZ(f).translate(e+t/2+(f?u*.1:0),o,l);i.push(n_(p,r[Math.floor(n()*r.length)])),e+=t+(f?u*.2:0)}}return i},l0=(e,t,n,r,i,a)=>{let o=t;return i.map(([t,i,s],c)=>{let l=X(t,i,s,0,i/2,0,.003).rotateY(r+(c%2?.16:-.07)*(c+1)).translate(e,o,n);return o+=i,n_(l,a[c])})},u0=8080243,d0={bed:()=>[[Y.wood(0x9a6a42),[hg(.055,.54,.95,-.7225,.27,0,.025,0,10),hg(.045,.27,.95,.7275,.135,0,.02,0,8),X(1.4,.06,.03,0,.14,.41),X(1.4,.06,.03,0,.14,-.41)]],[Y.cloth(0xefe5d3),[hg(1.38,.17,.9,.005,.235,0,.05),a0(-.69,-.2,.322,.462,.03,4,.007),hg(.34,.1,.56,-.5,.372,.02,.045,.03,16,e=>{e.y-=.03*Math.exp(-((e.x-.02)**2/.008+e.z**2/.016))*(e.y>0)})]],[Y.cloth(4025175),[a0(-.27,.7,.346,.476,.022,1)]],[Y.cloth(0xe3d2ac),[a0(-.33,-.2,.356,.48,.05,1,.012)]],[Y.wool(0xc98a35),[a0(.33,.66,.36,.5,.1,2,.01)]],[Y.tinted(),[...l0(-.02,.352,-.16,.5,[[.13,.018,.17]],[0xb4503a])]]],sofa:()=>[[Y.cloth(0xa43a28),[hg(1.43,.2,.62,0,.14,.01,.035,0,12),hg(1.42,.42,.17,0,.37,.24,.075,.012,14),hg(.17,.37,.65,-.638,.215,0,.075,.008,12),hg(.17,.37,.65,.638,.215,0,.075,.008,12),...[-.275,.275].flatMap(e=>[hg(.545,.12,.47,e,.292,-.075,.045,.016,16),hg(.53,.27,.13,e,.46,.12,.06,.004,14,e=>{e.z+=-.03*(1-(e.x/.27)**2)*(1-(e.y/.14)**2)*(e.z<0)+e.y*.14})])]],[Y.wood(7161127),[-1,1].flatMap(e=>[-1,1].map(t=>gg(.02,.05,e*.62,t*.25,.026)))],[Y.wool(0xe0c48b),[t_((e,t)=>{let n=(t*2-1)*2.1,r=.638+(Math.abs(n)<1.571?.098*Math.sin(n):Math.sign(n)*.098),i=Math.abs(n)<1.571?.318+.098*Math.cos(n):.318-(Math.abs(n)-1.571)*.3;return[r+.004*Math.sin(e*30),i+.004*Math.sin(e*13),-.27+.33*e+.012*Math.sin(t*9)]},24,40)]],[Y.cloth(3104098),[hg(.25,.25,.09,0,0,0,.044,0,14,e=>{let t=1-.1*(1-(e.x/.125)**2),n=1-.1*(1-(e.y/.125)**2);e.y*=t,e.x*=n}).rotateX(.35).rotateZ(.2).translate(-.41,.46,-.03)]]],corner:()=>[[Y.cloth(4156038),[hg(1.33,.2,.54,0,.14,.32,.035,0,12),hg(.54,.2,1.18,-.395,.14,0,.035,0,12),hg(1.33,.42,.16,0,.37,.51,.07,.01,14),hg(.16,.42,1.18,-.585,.37,0,.07,.01,14),hg(.13,.34,.54,.605,.2,.32,.06,.006),hg(.5,.12,.42,.285,.292,.215,.045,.014,14),hg(.55,.12,.42,-.235,.292,.215,.045,.014,14),hg(.42,.12,.57,-.295,.292,-.285,.045,.014,14),hg(.53,.26,.13,.25,.46,.39,.06),hg(.13,.26,.5,-.45,.46,-.28,.06)]],[Y.wood(7161127),[[-.6,-.54],[-.18,-.54],[.6,.12],[.6,.52],[-.6,.52]].map(([e,t])=>gg(.02,.05,e,t,.026))],[Y.cloth(0xd98f3e),[hg(.24,.24,.09,0,0,0,.044,0,12).rotateX(.4).rotateZ(-.15).translate(.42,.46,.25)]],[Y.cloth(0xe9ddc6),[hg(.24,.24,.09,0,0,0,.044,0,12).rotateX(.4).rotateY(.6).rotateZ(.2).translate(-.33,.46,.27)]]],shelf:()=>[[Y.wood(8015408),[X(1,.93,.02,0,.465,.138,.005),X(.03,.93,.3,-.485,.465,0,.006),X(.03,.93,.3,.485,.465,0,.006),...[.04,.33,.62,.918].map(e=>X(.97,.026,.296,0,e,0,.005)),X(.97,.03,.02,0,.014,-.13,.004),X(.02,.27,.27,.06,.48,0,.004)]],[Y.tinted(),[...c0([[-.45,.45,.054,.24,.2,-.02],[-.45,.03,.344,.235,.19,-.02],[-.45,-.1,.634,.25,.19,-.02],[.2,.45,.634,.24,.19,-.02]],31),...l0(.2,.345,-.03,0,[[.17,.026,.21],[.16,.02,.2],[.14,.03,.19]],[3104869,0xd9a441,0xa5432e]),...l0(-.32,.933,0,.2,[[.2,.03,.15],[.18,.022,.14]],[5008783,0xe6d9bd])]],[Y.glaze(0xe8dcc6,.4),[_g([[0,0],[.045,0],[.062,.03],[.055,.08],[.028,.115],[.034,.135],[.028,.133],[0,.1]],28).translate(.05,.633,-.02)]],[Y.glaze(4161414,.3),[new gn(.062,26,18).translate(.36,.43,-.03)]],[Y.wood(0xb98a4e),[_g([[0,0],[.045,0],[.04,.012],[.01,.018],[0,.03]],24).translate(.36,.343,-.03)]],[Y.wood(4074014),[X(.13,.17,.014,0,0,0,.004).rotateX(.18).translate(.08,1.015,.05)]],[Y.picture(`two`,96,128,(e,t,n)=>{e.fillStyle=`#d8c7a4`,e.fillRect(0,0,t,n),e.fillStyle=`#7f8e78`,e.fillRect(0,n*.62,t,n),e.fillStyle=`#4a3a33`;for(let[t,n]of[[36,1],[62,.86]])e.beginPath(),e.arc(t,74-26*n,9*n,0,7),e.fill(),e.beginPath(),e.ellipse(t,98,13*n,32*n,0,0,7),e.fill()}),[new v(.1,.14).rotateY(Math.PI).rotateX(.18).translate(.08,1.015,.0415)],!0],[Y.leaf(5932104),Array.from({length:16},(e,t)=>e_([[.36,.99,0],[.36+.06*Math.cos(t*2.4),1.03-t%3*.012,.06*Math.sin(t*2.4)],[.36+.1*Math.cos(t*2.4),.99-t%4*.03,.095*Math.sin(t*2.4)]].map((e,t)=>[...e,[.004,.012,.003][t]]),10,6,.5))],[Y.clay(0xd8cbb2),[_g([[0,0],[.04,0],[.052,.07],[.047,.07],[.04,.055],[0,.055]],24).translate(.36,.931,0)]]],chest:()=>[[Y.wood(5210240,.65),[hg(.7,.37,.42,0,.185,0,.012,0,6),...[.08,.195,.31].map(e=>X(.64,.1,.014,0,e,-.21,.006))]],[Y.wood(0xb58350),[X(.72,.025,.44,0,.382,0,.01)]],[Y.glaze(0xcaa04e,.35),[.08,.195,.31].flatMap(e=>[-.17,.17].map(t=>new gn(.0125,14,10).translate(t,e,-.224)))],[Y.wood(9067062),[hg(.24,.13,.1,.16,.462,.06,.02,0,8)]],[Y.cloth(0xd9cba8),[X(.12,.095,.008,.115,.462,.0085,.004)]],[Y.glaze(0xe7d9b8,.4),[new lr(.026,.026,.01,24).rotateX(Math.PI/2).translate(.225,.475,.008),new lr(.01,.01,.014,16).rotateX(Math.PI/2).translate(.225,.43,.006)]],[Y.glaze(0xf0e6d4,.5),[gg(.021,.1,-.23,.04,.02,.402),_g([[0,0],[.05,0],[.056,.008],[.03,.01],[0,.01]],28).translate(-.23,.394,.04),gg(.016,.07,-.15,.09,.015,.396)]],[Y.glow(0xffb35c,3),[[-.23,.512,.04],[-.15,.476,.09]].map(([e,t,n])=>new gn(.006,10,8).scale(.8,2,.8).translate(e,t,n))],[Y.tinted(),l0(-.05,.394,-.09,.2,[[.15,.012,.2],[.14,.008,.19]],[0xe6d9bd,0xc7663f])]],table:()=>[[Y.wood(0xa8703f),[hg(1.3,.035,.85,0,.5,0,.0165,0,12,e=>{let t=Math.abs(e.x)/.65,n=Math.abs(e.z)/.425,r=Math.max(0,t**7+n**7-1)>0?(t**7+n**7)**(-1/7):1;e.x*=r,e.z*=r}),X(1.13,.05,.02,0,.462,.33),X(1.13,.05,.02,0,.462,-.33),X(.02,.05,.66,-.565,.462,0),X(.02,.05,.66,.565,.462,0),...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>gg(.021,.485,e*.612,t*.387,.034))]],[Y.glaze(0xeadfc9,.35),[_g([[0,0],[.05,0],[.055,.012],[.115,.05],[.122,.062],[.116,.062],[.05,.02],[0,.018]],40).translate(.2,.517,.06)]],[Y.clay(0xdc7422),[o0(.16,.566,.04),o0(.235,.565,.035),o0(.2,.567,.105),o0(.2,.612,.062,.034)]],[Y.glaze(3498362,.3),s0(-.28,.517,.02,.9)],[Y.glaze(3809556,.2),[new mt(.0258,20).rotateX(-Math.PI/2).translate(-.28,.566,.02)]],[Y.picture(`notes`,256,180,(e,t,n)=>{e.fillStyle=`#f3ead6`,e.fillRect(0,0,t,n),e.fillStyle=`rgba(90,70,40,.22)`,e.fillRect(t/2-4,0,8,n),e.strokeStyle=`#4a4a63`,e.lineWidth=2;let r=ig(8);for(let t=0;t<9;t++)for(let n of[14,142]){if(n>100&&t>4)continue;e.beginPath();let i=n;for(e.moveTo(i,22+t*16);i<n+60+r()*42;)i+=4,e.lineTo(i,22+t*16+r()*5-2.5);e.stroke()}}),[new v(.27,.19).rotateX(-Math.PI/2).rotateY(.25).translate(-.42,.5215,-.2)],!0],[Y.cloth(8010540),[X(.28,.006,.2,0,0,0,.002).rotateY(.25).translate(-.42,.5175,-.2)]],[Y.plain(0xe0b43c,.5),[new lr(.0038,.0038,.15,6).rotateZ(Math.PI/2).rotateY(-.5).translate(-.24,.522,-.23)]],[Y.glaze(0xeadfc9,.35),[_g([[0,0],[.05,0],[.085,.012],[.083,.015],[.048,.006],[0,.005]],36).translate(.42,.517,-.22)]],[Y.clay(0xb98146),[hg(.075,.035,.05,.43,.543,-.21,.016,.006,6)]]],chair:()=>[[Y.wood(0xdcb14a,.5),[hg(.42,.03,.41,0,.31,0,.013,0,8,e=>{e.y>0&&(e.y-=.008*Math.exp(-(e.x**2+e.z**2)/.012))}),...[[-1,-1],[1,-1]].map(([e,t])=>gg(.013,.3,e*.19,t*.19,.018)),...[-1,1].map(e=>gg(.014,.6,e*.19,.19,.0155)),hg(.4,.09,.022,0,.56,.19,.01,0,8),X(.37,.024,.016,0,.44,.19),X(.36,.018,.014,0,.17,-.19),X(.014,.018,.36,-.19,.2,0),X(.014,.018,.36,.19,.2,0)]],[Y.wool(4156788),[t_((e,t)=>{let n=-.15+.3*e,r=t*2-1,i=Math.abs(r),a=.02+.012*i+.006*Math.sin(e*14+(r>0?2:0))*i;return i<.12?[n,.617-.3*r*r,.19+r/.12*.02]:[n*(1+.1*i),.613-(i-.12)*(r>0?.3:.25),.19+Math.sign(r)*a]},24,40),e_([[.13,.585,.165,.028],[.175,.5,.15,.026],[.18,.4,.15,.022],[.165,.345,.12,.02]],20,10),e_([[-.13,.585,.215,.028],[-.185,.51,.225,.026],[-.19,.42,.225,.022]],20,10)]]],stool:()=>[[Y.cloth(u0,.8),[_g([[0,.004],[.215,.004],[.248,.04],[.258,.12],[.252,.2],[.22,.265],[.13,.3],[.03,.302],[0,.296]],96,(e,t)=>1-.028*Math.exp(-(Math.sin(e*6)**2)/.02)*i0(t/.05)*i0((.312-t)/.03))]],[Y.wool(0xd9b36a),[new gn(.018,14,10).scale(1,.55,1).translate(0,.303,0)]]],plant:()=>{let e=[],t=[],n=ig(17);for(let r=0;r<17;r++){let i=r*2.4+n()*.4,a=r/17,o=.62-a*.26+n()*.05,s=.07+a*.13,c=r>11?.32:.02+.09*a,l=.15+.05*n(),u=.058+.014*n(),d=Math.cos(i),f=Math.sin(i);t.push(e_([[0,.2,0,.005],[d*s*.35,o*.7,f*s*.35,.0045],[d*s,o,f*s,.003]],12,6)),e.push(t_((e,t)=>{let n=(t*2-1)*u*Math.sin(Math.PI*Math.min(1,e*.96+.04)**.75),r=e*l,i=-c*(r/l)**1.7+.35*Math.abs(n),a=s+r*(1-c*.8);return[d*a-f*n,o+i+.02*Math.sin(e*3),f*a+d*n]},12,8))}return[[Y.clay(0xbd6a4a),[_g([[0,0],[.115,0],[.125,.012],[.155,.18],[.17,.182],[.17,.225],[.152,.225],[.145,.19],[0,.19]],40)]],[Y.clay(3811872),[new mt(.147,28).rotateX(-Math.PI/2).translate(0,.2,0)]],[Y.leaf(5077569),e],[Y.leaf(7178826),t]]},rug:()=>[[Y.picture(`rug`,1024,704,(e,t,n)=>{let r=ig(4);e.clearRect(0,0,t,n),e.strokeStyle=`#d9c9a2`,e.lineWidth=2.4;for(let i=6;i<n-4;i+=6.5)for(let[n,a]of[[30,2],[t-26-4,t-2]])e.beginPath(),e.moveTo(n,i),e.lineTo(a,i+r()*7-3.5),e.stroke();e.fillStyle=`#26365a`,e.fillRect(26,0,t-52,n);let i=(r,i,a)=>{e.strokeStyle=a,e.lineWidth=i,e.strokeRect(26+r,r,t-52-2*r,n-2*r)};i(20,13,`#a5412c`),i(38,4,`#dfc994`),i(76,4,`#dfc994`),e.fillStyle=`#dfc994`;for(let r=84;r<t-26-40;r+=34)for(let t of[57,n-57])e.beginPath(),e.moveTo(r,t-9),e.lineTo(r+9,t),e.lineTo(r,t+9),e.lineTo(r-9,t),e.fill();for(let r=92;r<n-70;r+=34)for(let n of[83,t-26-57])e.beginPath(),e.moveTo(n,r-9),e.lineTo(n+9,r),e.lineTo(n,r+9),e.lineTo(n-9,r),e.fill();for(let r=0;r<3;r++){let i=t/2+(r-1)*232,a=n/2;for(let[t,n]of[[150,`#a5412c`],[118,`#26365a`],[100,`#dfc994`],[84,`#a5412c`],[48,`#26365a`],[24,`#dfc994`]]){e.fillStyle=n,e.beginPath();for(let n=0;n<16;n++){let r=n/16*r0,o=t*(n%2?.8:1);e.lineTo(i+Math.cos(r)*o*.86,a+Math.sin(r)*o*1.15)}e.fill()}}for(let i=0;i<26e3;i++)e.fillStyle=r()>.5?`rgba(255,240,210,.07)`:`rgba(0,0,20,.10)`,e.fillRect(26+r()*(t-52),r()*n,5,1.6)},{alphaTest:.4}),[new v(1.6,1.1,1,1).rotateX(-Math.PI/2).translate(0,.009,0)],!0]]},f0=new Map,p0=e=>t=>{for(let n of rm[e].outlines.length>1?rm[e].outlines.map(e=>{let t=e.reduce((e,t)=>e+t[0],0)/4,n=e.reduce((e,t)=>e+t[1],0)/4;return e.map(([e,r])=>[t+(e-t)*1.6,n+(r-n)*1.6])}):rm[e].outlines){t.beginPath();for(let[e,r]of n)t.lineTo(e,-r);t.fill()}};function m0(e){if(!f0.has(e)){let t=i_(d0[e]());t.children.forEach((e,t)=>{e.userData.part=t}),e===`rug`?t.children[0].castShadow=!1:t.add(o_(e,...rm[e].size,p0(e))),e===`table`&&t.add(Object.assign(o_(`under`,1.3,.85,e=>e.fillRect(-.5,-.3,1,.6),.22))),f0.set(e,t)}let t=f0.get(e).clone();return t.userData={kind:e},p1(e,t),t}var h0=(e,t)=>{e.position.set(t.x,0,-t.y),e.rotation.y=t.a,e.scale.setScalar(t.k??1)},g0=new R({color:9275778,roughness:.95}),_0=new R({color:6183767,roughness:1}),ev=new Map,tv={bed:()=>[hg(.055,.54,.95,-.7225,.27,0,.025),hg(1.42,.3,.94,.02,.17,0,.05),hg(.32,.1,.56,-.5,.36,0,.045,.03,12)],sofa:()=>d0.sofa()[0][1],corner:()=>d0.corner()[0][1],shelf:()=>d0.shelf()[0][1],chest:()=>[...d0.chest()[0][1],...d0.chest()[1][1]],table:()=>d0.table()[0][1],chair:()=>d0.chair()[0][1],stool:()=>d0.stool()[0][1],plant:()=>d0.plant().filter((e,t)=>t!==1).flatMap(([,e])=>e)};function nv(e){if(!ev.has(e)){let t=i_([[g0,tv[e]()]]);e===`plant`&&(t.children[0].material=g0.clone(),t.children[0].material.side=2),ev.set(e,t)}let t=ev.get(e).clone();return t.userData={kind:e},t}function rv(e,t){e=Math.max(.14,e),t=Math.max(.14,t);let n=new de,r=new K(hg(e,.26,t,0,.13,0,.06,.01,12,e=>{let t=1+.16*(.13-e.y);e.x*=t,e.z*=t,e.x+=.006*Math.sin(e.z*40)*(e.y<0)}),_0);return r.castShadow=r.receiveShadow=!0,n.add(r),n}var iv=.86,av=.09,ov=.1,sv=2.4,cv={x0:.3,x1:1.3,sill:.45,head:1.62},lv=(e,t)=>og(Math.min(1024,Math.round(e*200)),176,(n,r,i)=>{let a=ig(t+11),o=e=>i-e/iv*i;n.fillStyle=`#e8d8ba`,n.fillRect(0,0,r,i),n.fillStyle=`#8c9a78`,n.fillRect(0,o(.5),r,i),n.fillStyle=`rgba(255,248,226,.5)`,n.fillRect(0,o(.505),r,1.4);for(let e=0;e<r*3;e++)n.fillStyle=a()>.5?`rgba(255,250,235,.05)`:`rgba(60,40,20,.045)`,n.fillRect(a()*r,a()*i,2+a()*9,1+a()*3);let s=(e,t,a,o,s)=>{let c=n.createLinearGradient(e,t,a,o);c.addColorStop(0,`rgba(48,28,14,${s})`),c.addColorStop(.35,`rgba(48,28,14,${s*.35})`),c.addColorStop(1,`rgba(48,28,14,0)`),n.fillStyle=c,n.fillRect(0,0,r,i)},c=.32/e*r;s(0,0,c,0,.4),s(r,0,r-c,0,.4),s(0,i,0,i-.2/iv*i,.34)}),uv=()=>og(256,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#1f3562`),r.addColorStop(.55,`#4d6a9a`),r.addColorStop(.8,`#c99a86`),r.addColorStop(1,`#e8a76a`),e.fillStyle=r,e.fillRect(0,0,t,n);let i=ig(6);e.fillStyle=`#1b2438`;for(let r=-10;r<t;){let t=26+i()*34,a=40+i()*46;e.fillRect(r,n-a,t,a),i()>.4&&(e.beginPath(),e.moveTo(r-2,n-a),e.lineTo(r+t/2,n-a-18),e.lineTo(r+t+2,n-a),e.fill());for(let o=0;o<4;o++)i()>.45&&(e.fillStyle=`#ffcf7a`,e.fillRect(r+6+i()*(t-16),n-a+8+i()*(a-20),4,6),e.fillStyle=`#1b2438`);r+=t+i()*5}}),dv=(e,t,n)=>{e.fillStyle=`#f4ecd8`,e.fillRect(0,0,t,n),e.lineCap=e.lineJoin=`round`,e.strokeStyle=`#c4452f`,e.lineWidth=6,e.beginPath(),e.ellipse(t/2,n*.55,t*.2,n*.17,.05,0,6.1),e.stroke(),e.strokeStyle=`#2f5d8a`,e.lineWidth=4;for(let r=0;r<12;r++){let i=r/12*6.283+.2,a=Math.cos(i),o=Math.sin(i);e.beginPath(),e.moveTo(t/2+a*t*.2,n*.55+o*n*.17),e.quadraticCurveTo(t/2+a*t*.3+6,n*.55+o*n*.27-8,t/2+a*t*.37,n*.55+o*n*.3),e.stroke()}e.fillStyle=`#222`;for(let r of[-.07,.06])e.beginPath(),e.arc(t/2+r*t,n*.52,5,0,7),e.fill();e.strokeStyle=`#222`,e.lineWidth=3,e.beginPath(),e.arc(t/2,n*.57,12,.3,2.7),e.stroke(),e.strokeStyle=`#e0a528`,e.lineWidth=6,e.beginPath(),e.arc(t*.14,n*.14,14,0,7),e.stroke()},fv=(e,t,n,r)=>(i,a,o)=>{i.fillStyle=e,i.fillRect(0,0,a,o),i.fillStyle=r,i.beginPath(),i.arc(a*.66,o*.34,o*.13,0,7),i.fill();for(let[e,r,s]of[[.55,9,t],[.72,-7,n]]){i.fillStyle=s,i.beginPath(),i.moveTo(0,o);for(let t=0;t<=a;t+=4)i.lineTo(t,o*e+r*Math.sin(t/a*5+r));i.lineTo(a,o),i.fill()}};function pv(e){let t=new de,{w:n,d:r}=e,i=sm(e),a=Y.plain(5521455,.9),o=Y.plain(8219220,.95),s=[],c=[],l=new b(new me(i.map(([e,t])=>new ar(e,t)))).rotateX(-Math.PI/2),u=new K(l,new dr({roughness:.58,clearcoat:.12,clearcoatRoughness:.45,...cg()}));u.receiveShadow=!0,t.add(u),i.forEach(([e,n],l)=>{let[u,d]=i[(l+1)%i.length],f=Math.hypot(u-e,d-n),p=(u-e)/f,m=(d-n)/f,h=m,g=-p,_=g<-.5||n<.01&&d<.01,y=_?ov:iv,b=_&&n<-.01&&d<-.01,x=g>.5&&d>r-.01,S=new de;S.position.set((e+u)/2+h*av/2,0,-((n+d)/2+g*av/2)),S.rotation.y=Math.atan2(m,p),t.add(S);let C=b?Y.plain(4152140,.6):new R({map:lv(f,l),roughness:.93}),w=t=>(e+u)/2-t,T=(e,t,n,r)=>{let i=new rn(t-e,r-n,av).translate((e+t)/2,(n+r)/2,0),s=i.attributes.position,c=i.attributes.uv;for(let e=20;e<24;e++)c.setXY(e,s.getX(e)/f+.5,s.getY(e)/iv);let l=new K(i,[o,o,a,o,o,C]);l.castShadow=l.receiveShadow=!0,S.add(l)},E=(e,t,n,r)=>s.push(new rn(t-e,r-n,av).translate((e+t)/2,(n+r)/2,0).rotateY(S.rotation.y).translate(S.position.x,0,S.position.z)),D=_?0:av;if(x){let e=w(cv.x1),t=w(cv.x0);T(-f/2-D,e,0,y),T(t,f/2+D,0,y),T(e,t,0,cv.sill),E(-f/2-D,e,y,sv),E(t,f/2+D,y,sv),E(e,t,cv.head,sv)}else T(-f/2-D/2,f/2+D/2,0,y),E(-f/2-av,f/2+av,y,sv);if(!_){let e=i_([[Y.plain(0xf0e5cf,.6),[X(f,.055,.012,0,.0275,-.045-.005,.004)]]]);S.add(e)}let O=og(8,64,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(24,12,4,.62)`),r.addColorStop(.3,`rgba(24,12,4,.24)`),r.addColorStop(1,`rgba(24,12,4,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),k=new K(new v(f,.3).rotateX(-Math.PI/2),new ot({map:O,transparent:!0,depthWrite:!1}));k.rotation.y=Math.PI,k.position.set(0,.003,-.195),c.push(k),f>.3&&!b&&S.add(k)});let d=new K(new rn(n+.4,.05,r+.4),new ot({colorWrite:!1,depthWrite:!1}));d.position.set(n/2,sv,-r/2),d.castShadow=!0,t.add(d);for(let e of s){let n=new K(e,d.material);n.castShadow=!0,t.add(n)}let f=(cv.x0+cv.x1)/2,p=cv.x1-cv.x0,m=-r,h=Y.plain(0xf3ead8,.55),g=new K(new v(p,.56).translate(f,cv.sill+.28-0,m-av+.004),new ot({map:uv(),toneMapped:!1})),_=g.geometry.attributes.uv;for(let e=0;e<4;e++)_.setY(e,_.getY(e)*.8);g.geometry.attributes.position.setY(0,iv),g.geometry.attributes.position.setY(1,iv),t.add(g);let y=[X(.03,iv-cv.sill,.05,cv.x0+.015,(iv+cv.sill)/2,m-.055,.004),X(.03,iv-cv.sill,.05,cv.x1-.015,(iv+cv.sill)/2,m-.055,.004),X(.035,iv-cv.sill,.045,f,(iv+cv.sill)/2,m-.055,.004),X(p,.03,.05,f,cv.sill+.015,m-.055,.004),X(p+.08,.022,.12,f,cv.sill-.004,m-.022,.006),X(p,.02,.04,f,.74,m-.055,.004)],x=ig(12),S=(e,t,n)=>t_((r,i)=>{let a=.835-i*.47,o=.75+.25*i;return[e+(t-e)*(.5+(r-.5)*o),a,m+.066+.013*Math.sin(r*34+n)*(.6+.5*i)]},60,8);t.add(i_([[h,y],[Y.wool(0xb6603c),[S(cv.x0-.14,cv.x0+.1,1),S(cv.x1-.1,cv.x1+.14,3)]],[Y.wood(6110503),[new lr(.008,.008,p+.36,10).rotateZ(Math.PI/2).translate(f,.84,m+.066)]],[Y.clay(0xc9774f),[new lr(.032,.024,.05,20).translate(1.12,cv.sill+.032,m-.01)]],[Y.leaf(7050325),Array.from({length:9},(e,t)=>e_([[1.12,cv.sill+.055,m-.01,.008],[1.12+.03*Math.cos(t*2.4),cv.sill+.09+x()*.03,m-.01+.03*Math.sin(t*2.4),.009],[1.12+.045*Math.cos(t*2.4),cv.sill+.12+x()*.04,m-.01+.04*Math.sin(t*2.4),.002]],8,6,.8))]]));let C=n-.007,w=[],E=[[1.18,.7,.3,.2,fv(`#e9cfa4`,`#b5663f`,`#5b4a52`,`#d8432a`),`a`],[1.62,.705,.17,.22,fv(`#cfd8cd`,`#4f7f83`,`#2c4a5e`,`#f1e3b8`),`b`]];for(let[e,n,r,i,a,o]of E)w.push(X(.014,i+.03,r+.03,C,n,-e,.004)),t.add(i_([[Y.picture(o,150,110,a),[new v(r,i).rotateY(-Math.PI/2).translate(C-.0085,n,-e)],!0]]));if(t.add(i_([[Y.wood(4139807),w],[Y.picture(`kid`,220,160,dv),[new v(.24,.175).rotateZ(.06).rotateY(-Math.PI/2).translate(C+.003,.68,-2.42)],!0],[Y.plain(0xe7d592,.6),[X(.002,.018,.05,C+.001,.762,-2.36,.001)]],[Y.plain(0xf5efe2,.4),[X(.01,.07,.05,C+.002,.6,-.3,.004),X(.008,.028,.018,C-.006,.602,-.3,.003)]]])),e.notch){let[i,a]=e.notch,o=n-i,s=-(r-a),c=o+.3;t.add(i_([[Y.wood(9067062),[X(.62,.05,.018,o+.45,.775,s+.01,.005)]],[Y.glaze(0xc9a45c,.35),[.22,.45,.68].map(e=>e_([[o+e,.775,s+.015,.006],[o+e,.768,s+.045,.005],[o+e,.785,s+.055,.007]],8,8))],[Y.cloth(0xc9973f),[t_((e,t)=>{let n=(e-.5)*2,r=.035+.115*Math.min(1,t*3.2)**.6+.02*t,i=Math.sqrt(Math.max(0,1-n*n));return[c-.08+n*r+.004*Math.sin(t*20),.76-t*.5,s+.018+(.05+.022*t)*i+.008*Math.sin(n*11)*t]},40,24),e_([[c-.19,.69,s+.05,.026],[c-.245,.56,s+.05,.026],[c-.25,.4,s+.045,.024]],14,10),e_([[c+.03,.69,s+.05,.026],[c+.085,.56,s+.055,.026],[c+.09,.41,s+.05,.024]],14,10)]],[Y.wool(0xa53a30),[t_((e,t)=>[o+.45+(e-.5)*.07+.012*Math.sin(t*5),.782-t*.42,s+.05+.014*Math.cos(e*9)+.01*(1-t)],10,24),t_((e,t)=>[o+.49+(e-.5)*.07-.01*Math.sin(t*5),.782-t*.3,s+.036+.012*Math.cos(e*9)],10,24)]],[Y.cloth(5333102),[hg(.17,.2,.07,o+.69,.55,s+.045,.034,.01,10),e_([[o+.63,.64,s+.045,.006],[o+.68,.79,s+.05,.006],[o+.74,.64,s+.045,.006]],16,6)]]]))}let O=[],k=[],A=[1.5,2.05,2.6,3.15,3.7].filter(t=>t<n-(e.notch?.[0]??0)-.02),j=[];for(let e=0;e+1<A.length;e++){let t=[];for(let n=0;n<=6;n++){let r=n/6,i=A[e]+(A[e+1]-A[e])*r,a=.815-.3*r*(1-r);t.push([i,a,m+.012,.0016]),(n<6||e+2===A.length)&&(O.push(new gn(.0072,10,8).translate(i,a-.009,m+.016)),j.push(i,a-.009,m+.03))}k.push(e_(t,24,5))}let ee=og(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(255,196,120,.85)`),t.addColorStop(.25,`rgba(255,170,90,.28)`),t.addColorStop(1,`rgba(255,150,70,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}),M=new ut().setAttribute(`position`,new T(j,3));t.add(i_([[Y.glow(0xffc27a,4),O],[Y.plain(3025444),k]]),new D(M,new F({map:ee,size:.13,transparent:!0,depthWrite:!1,blending:2})));let N=i_([[Y.wool(4608842),[X(.6,.012,.32,e.door.x,.007,-.12,.005)]]]);return N.children[0].castShadow=!1,t.add(N),t}var mv={sofa:[.27,.362,-.08,e0?3:.5],corner:[.3,.362,.18,e0?2.6:.4],bed:[.2,.345,.16,e0?.15:2.2],stool:[0,e0?.291:.302,0,.3]},hv=1.75;function gv(e,{shape:t,note:n}){let r={uAxis:{value:new B(0,1,0)},uAngle:{value:0},uNeck:{value:new B(...n?.neck??[0,0,0])},uLift:{value:new B},uBreath:{value:0}},i=(e,t)=>(e.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float bend; uniform vec3 uAxis, uNeck, uLift; uniform float uAngle, uBreath; varying vec3 vFur;
    vec3 swing(vec3 v, float a) { float c = cos(a), s = sin(a); return v * c + cross(uAxis, v) * s + uAxis * dot(uAxis, v) * (1.0 - c); }`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
objectNormal = swing(objectNormal, uAngle * bend);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFur = position; transformed.y *= 1.0 + uBreath * (1.0 - bend) * smoothstep(0.02, 0.08, position.y); transformed = uNeck + swing(transformed - uNeck, uAngle * bend) + uLift * bend;`),t&&s_(e),t&&(e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vFur;
      float h3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); } float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
float a = atan(vFur.z, vFur.x), hair = n3(vec3(a * 26.0, length(vFur.xz) * 520.0, vFur.y * 480.0)) * 0.6 + n3(vFur * vec3(300.0, 900.0, 300.0)) * 0.4; diffuseColor.rgb *= 1.0 + 0.56 * (hair - 0.5) * (1.0 - smoothstep(0.0007, 0.0025, length(fwidth(vFur))));`))},e.customProgramCacheKey=()=>`cat${t}`,e),o=new K(t,i(new dr({vertexColors:!0,roughness:.92,sheen:.8,sheenRoughness:.45,sheenColor:new G(0xcbb9a2)}),!0));if(o.castShadow=o.receiveShadow=!0,o.customDepthMaterial=i(new mr({depthPacking:_n}),!1),o.frustumCulled=!1,e.add(o),!n?.turn)return(e,t)=>{r.uBreath.value=.045*Math.sin(t*1.5)};let s=n.turn,c=new a().setFromRotationMatrix(new cr().set(s[0],s[1],s[2],0,s[3],s[4],s[5],0,s[6],s[7],s[8],0,0,0,0,1)),l=new de,u=new B(...n.at),d=new B(0,0,1).applyQuaternion(c),f=Math.atan2(d.x,d.z),p=new a,m=new j,h=new a,g=new B;e.add(l);let _=new R({color:0xd9a83a,roughness:.15,emissive:5913100}),v=new R({color:1182728,roughness:.3}),y=n.eyes.map(([e,t,n])=>{let r=new de;return r.position.set(e,t,n-.0052),r.rotation.set(0,e*14,0),r.add(new K(new gn(.0078,16,12),_),new K(new gn(.0062,12,10).scale(.34,.92,.5).translate(0,0,.0054),v)),l.add(r),r}),b=[-1,1].map(e=>{let t=new K(new P(new H(n.lids.map(([t,n,r])=>new B(e*t,n,r))),16,75e-5,6),v);return l.add(t),t});return(e,t,n)=>{let i=Math.max(-1.75,Math.min(hv,Math.atan2(Math.sin(n-f),Math.cos(n-f)))),a=e*e*(3-2*e);p.setFromEuler(m.set(.12,f+i,0,`YXZ`)),h.copy(c).slerp(p,a).multiply(p.copy(c).invert()),h.w<0&&h.set(-h.x,-h.y,-h.z,-h.w);let o=2*Math.acos(Math.min(1,h.w)),s=Math.sqrt(Math.max(1e-12,1-h.w**2));r.uAngle.value=o,o>1e-4&&r.uAxis.value.set(h.x/s,h.y/s,h.z/s).normalize(),r.uLift.value.set(-.004,.034,-.004).multiplyScalar(a),r.uBreath.value=.045*Math.sin(t*1.5),l.quaternion.copy(h).multiply(c),l.position.copy(g.copy(u).sub(r.uNeck.value).applyQuaternion(h)).add(r.uNeck.value).add(r.uLift.value);let d=Math.max(0,(e-.35)/.65);for(let e of y)e.visible=d>.02,e.scale.set(1,.1+.9*d,1);for(let e of b)e.visible=d<.3}}var _v=(e,t)=>e.replaceChildren(...t.split(/\b(Soft|Orange|Hard|Blue)\b/).map((e,t)=>t%2?Object.assign(document.createElement(`span`),{className:e===`Soft`||e===`Orange`?`soft`:`hard`,textContent:e}):e)),ey=e=>1.5+.3*e.split(/\s+/).filter(Boolean).length,ty=[`none`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`],ny=e=>rm[e].name.toLowerCase(),ry={chest:`chests`,bookcase:`bookcases`},iy=e=>ry[ny(e)]??`${ny(e)}s`,ay={sofa:`red`,corner:`blue`,bed:`green`,stool:`purple`,chair:`yellow`,plant:`green`},oy={table:e=>`there are oranges on ${e>1?`your tables`:`your table`}`,chest:()=>`candles are burning`,shelf:e=>`your ${e>1?`bookcases are`:`bookcase is`} full of books`,rug:()=>`you have a rug`};function sy(e,t){let n=t=>e.filter(e=>e===t).length,r=e=>Object.keys(e).filter(e=>n(e)),i=r(ay),a=i.find(e=>e!==t)&&i[0]!==t?i[0]:i.find(e=>e!==t&&e!==`plant`)??i[0],o=r(oy)[0],s=[];return a&&s.push(n(a)>1?`your ${iy(a)} are ${ay[a]}`:`your ${ny(a)} is ${ay[a]}`),t?s.push(`a cat sleeps on ${t===a?n(a)===1?`it`:`one of them`:n(t)>1?`one of your ${iy(t)}`:`your ${ny(t)}`}`):o&&s.push(oy[o](n(o))),s.length||s.push(`it is evening`),`It does not know that ${s.join(s.length>1?`, or that `:``)}.`}function cy(e,t=[],n=0,r=[]){let i=e.filter(e=>e.says===e.kind),a=e.filter(e=>e.says&&e.says!==e.kind),o=e.filter(e=>e.met&&!e.says),s=e.filter(e=>!e.met&&!e.says),c=t=>e.filter(e=>e.kind===t).length,l=e=>c(e)>1?`one of your ${iy(e)}`:`your ${ny(e)}`,u=[...a.map(e=>`It took ${l(e.kind)} for ${uy[e.says]}.`),...o.map(e=>`It could not say what ${l(e.kind)} is.`),...s.length>2?[`It never met ${ty[s.length]} of them.`]:s.map(e=>`It never met ${l(e.kind)}.`),...r.map(e=>e.says?e.says===e.kind?`It counted ${l(e.kind)} twice.`:`It also took a piece of ${l(e.kind)} for ${uy[e.says]}.`:`It does not know what a piece of ${l(e.kind)} is.`),...(e.length?t:t.slice(1)).map(e=>`It took a piece of wall for ${uy[e]}.`),...n?[`It believes in something more where there is only wall.`]:[]].filter((e,t,n)=>n.indexOf(e)===t),d=e.length,f=i.length,p;if(!d)p=t.length?`There was nothing to find. It believes in ${uy[t[0]]}.`:`There was nothing to find.`;else if(f===d){p=d===1?`It named your ${ny(e[0].kind)} right`:d===2?`It named both right`:`It named all ${ty[d]} right`;let t=u.shift();p+=t?`, but it${t.slice(2)}`:`.`}else p=`${f?`It named ${ty[f]} of ${ty[d]} right.`:d===1?``:`It named none of them right.`} ${u.shift()}`.trim();let m=u.length>3?[...u.slice(0,2),`It made ${ty[u.length-2]??`many`} more mistakes.`]:u;return{first:p,rest:m,right:f,of:d}}function ly(e,t,n,r){let i=new Map,a=[],o=[],s=0;for(let n of e){let e=new Map;for(let r of n.ids){let n=t(r);n!==void 0&&e.set(n,(e.get(n)??0)+1)}if(!e.size)continue;let[r,o]=[...e].sort((e,t)=>t[1]-e[1])[0];r<0?n.kind?a.push(n.kind):n.ids.length>2&&s++:i.set(r,[...i.get(r)??[],{n:o,kind:n.kind,size:n.ids.length}])}let c=new Map;for(let[e,t]of i){t.sort((e,t)=>t.n-e.n),c.set(e,t[0].kind);for(let r of t.slice(1))(r.kind||r.size>2)&&o.push({kind:n[e],says:r.kind})}return{...cy(n.map((e,t)=>({kind:e,met:r(t),says:c.get(t)??null})).filter(e=>e.kind!==`rug`),a,s,o),again:o.length,walls:a.length}}var uy={bed:`a bed`,sofa:`a sofa`,corner:`a corner sofa`,shelf:`a bookcase`,chest:`a chest`,table:`a table`,chair:`a chair`,stool:`a round seat`,plant:`a plant`},dy=[``,``,`Two`,`Three`,`Four`,`Five`,`Six`,`Seven`,`Eight`],fy=e=>e[0].toUpperCase()+e.slice(1),py=e=>e.posts>1?`${dy[e.posts]??`Many`} thin posts`:`${e.give>.2?`Soft`:`Hard`}, ${Math.max(1,Math.round(e.long*10))*10} cm of it`;function my(e,t){let n=e.kind??null,r=e.sure>.85?`.`:`?`;return t!==void 0&&t===n?``:n?t?`Not ${uy[t]}. ${fy(uy[n])}${r}`:`${py(e)}: ${uy[n]}${r}`:t?`Not ${uy[t]}. It does not know.`:`${py(e)}. It does not know what.`}var hy=e=>e.kind?uy[e.kind]+(e.sure>.85?``:`?`):`?`;function gy(e,t){let n=new Set,r=[];for(let i of[...e].sort((e,t)=>e.id-t.id)){let e=i.kind&&t(i);e&&(r.some(t=>t.o.kind===i.kind&&Math.hypot(t.p.x-e.x,t.p.y-e.y)<.9*Math.min(...rm[i.kind].size)*Math.min(t.o.k??1,i.k??1))?n.add(i.id):r.push({o:i,p:e}))}return n}function _y(e,t,n){let r=`${n}|${t}`;if(e.key===r)return;e.key=r;let i=n&&document.createElement(`s`);i&&(i.textContent=n),e.el.replaceChildren(...i?[i,t]:[t]),e.goal=null}var e2=18,t2=5,n2=ah.length,r2=(e,t,n)=>Math.max(t,Math.min(n,e)),i2=13,a2=.0135;function o2(e=!1){let t=new de,n=new de;t.add(n);let r={uPress:{value:new Float32Array(n2)},uRoot:{value:new Float32Array(ah)},uDent:{value:new ft(1,0,0,0)},uBreath:{value:0},uHeart:{value:0}},i=(e,t=!1)=>(e.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      uniform float uPress[${n2}]; uniform float uRoot[${n2}]; uniform vec4 uDent; uniform float uBreath; varying vec3 vBody;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vec3 spot = position, move = vec3(0.0);
      #ifdef USE_INSTANCING
        spot = (instanceMatrix * vec4(position, 1.0)).xyz; // a stitch gives way with the place on the shell where it sits
      #endif
      vBody = spot; float turn = atan(-spot.z, spot.x), low = exp(-pow((spot.y - 0.052) / 0.024, 2.0)), give = 0.0;
      for (int i = 0; i < ${n2}; i++) { float d = turn - uRoot[i]; d = atan(sin(d), cos(d)); give += uPress[i] * exp(-d * d / 0.02); }
      vec2 out2 = normalize(spot.xz + 1e-5); move.xz -= out2 * give * 0.034 * low;
      float bump = uDent.w * smoothstep(0.55, 1.0, dot(out2, uDent.xy)); move.xz -= out2 * bump * (0.4 + 0.6 * smoothstep(0.14, 0.02, spot.y)); move.y += bump * 0.25 * smoothstep(0.05, 0.12, spot.y);
      float top = smoothstep(0.045, 0.13, spot.y); move.y += uBreath * 0.0042 * top; move.xz += (spot.xz + move.xz) * uBreath * 0.012 * top;
      #ifdef USE_INSTANCING
        move = transpose(mat3(instanceMatrix)) * move;
      #endif
      transformed += move;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uHeart; varying vec3 vBody;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      vec3 q = (vBody - vec3(-0.012, 0.085, 0.0)) / vec3(0.075, 0.075, 0.062); float warm = exp(-dot(q, q) * 1.15); totalEmissiveRadiance += vec3(1.0, 0.30, 0.09) * warm * uHeart;`),t&&s_(e),t&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float seam; centroid varying float vSeam;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSeam = seam;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
centroid varying float vSeam;`).replace(`#include <color_fragment>`,`#include <color_fragment>
float fine = 1.0 - smoothstep(0.005, 0.014, length(fwidth(vBody))), worn = smoothstep(0.58, 0.82, vSeam) * fine; diffuseColor.rgb = mix(diffuseColor.rgb * 0.86, mix(mix(vec3(0.16, 0.062, 0.035), diffuseColor.rgb, smoothstep(0.12, 0.46, vSeam)), vec3(0.62, 0.36, 0.13), worn * 0.85), fine);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.3, worn);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = worn * 0.55;`))},e.customProgramCacheKey=()=>`soft${t}`,e),o=i(new dr({color:0xeee6d8,roughness:.42,sheen:.5,sheenRoughness:.6,sheenColor:new G(0xffe2c8),clearcoat:.25,clearcoatRoughness:.5})),s=g1?i(new dr({color:0xe9dfcd,roughness:.5,clearcoat:.2,clearcoatRoughness:.5}),!0):null,c=i(new R({color:0xd8b39f,roughness:.85})),l=new R({color:3814706,roughness:.8}),u=new R({color:0xc9b49a,roughness:.8}),d=(e,t)=>{let n=e.attributes.position;for(let e=0;e<n.count;e++)n.setXYZ(e,...t(n.getX(e),n.getY(e),n.getZ(e)));return e.computeVertexNormals(),e},f=new K(d(new gn(1,72,44),(e,t,n)=>{let r=(e+1)/2,i=.108*(1-.5*r**1.5),a=.95-.3*r**2;return[e*th*1.14-.004,t>0?.044+i*t**.88:.044-.03*(-t)**.75,n*th*a]}),o);f.castShadow=f.receiveShadow=!0,n.add(f);let p=new K(d(new tt(1,.1,18,120).rotateX(Math.PI/2),(e,t,n)=>{let r=Math.hypot(e,n),i=e/r,a=n/r,o=.95-.3*((i+1)/2)**2,s=(r-1)*.07;return[i*(th*1.128+s)-.004,.05+t*.13,a*(th*o*.99+s)]}),c);p.castShadow=!0,n.add(p);let m=new ge(new sn(.0011,.0062,3,6).rotateZ(Math.PI/2),i(new R({color:0xb4583a,roughness:.9})),26),h=new cr,g=new j;for(let e=0;e<26;e++){let t=-.9+1.78*e/25;(t+1)/2,Math.sqrt(1-t*t);let n=e=>.044+.108*(1-.5*((e+1)/2)**1.5)*Math.sqrt(Math.max(0,1-e*e))**.88,r=Math.atan2(n(t+.02)-n(t-.02),.04*th*1.14);h.makeRotationFromEuler(g.set(0,.5,r,`ZYX`)).setPosition(t*th*1.14-.004,n(t)+8e-4,0),m.setMatrixAt(e,h)}n.add(m),g1&&_1().then(e=>{f.geometry.dispose(),f.geometry=e,f.material=s,m.visible=!1;let t=e.attributes.position,n=new Float32Array(240).fill(0),r=e=>r2(Math.round((e/(th*1.2)+1)/2*239),0,239);for(let e=0;e<t.count;e++)if(Math.abs(t.getZ(e))<.012){let i=r(t.getX(e));n[i]=Math.max(n[i],t.getY(e))}for(let e=1;e<240;e++)n[e]||(n[e]=n[e-1]);let i=e=>{let t=r(e);return(n[Math.max(0,t-1)]+2*n[t]+n[Math.min(239,t+1)])/4};for(let e=0;e<26;e++){let t=(-.9+1.78*e/25)*th*1.14-.004;h.makeRotationFromEuler(g.set(0,.5,Math.atan2(i(t+.003)-i(t-.003),.006),`ZYX`)).setPosition(t,i(t)+8e-4,0),m.setMatrixAt(e,h)}m.instanceMatrix.needsUpdate=!0}).catch(()=>{});let _=new K(new gn(.0105,20,14).scale(.9,.8,1.15),new dr({color:0x9c5a4c,roughness:.35,clearcoat:.8,clearcoatRoughness:.2}));_.position.set(th*1.12,.064,0),n.add(_);let v=[1,-1].map(e=>{let n=new K(new lr(.035,.035,.02,28).rotateX(Math.PI/2),l);n.position.set(-.005,.035,-e*.085),n.castShadow=!0;let r=new K(new lr(.021,.023,.023,5).rotateX(Math.PI/2),u);return n.add(r),t.add(n),n}),y=n2+1,b=new ut,x=new Float32Array(y*95*3),S=new Float32Array(y*95*3),C=new Float32Array(y*95*3),w=[];for(let e=0;e<y;e++)for(let t=0;t<=e2;t++)for(let n=0;n<t2;n++){let r=e*95+t*t2+n,i=t/e2,a=e<n2?[.97-.1*i,.93-.1*i,.86-.08*i]:[.76,.56,.48];if(C.set(a,3*r),t<e2){let i=e*95+t*t2+(n+1)%t2;w.push(r,i,r+t2,i,i+t2,r+t2)}}b.setIndex(w),b.setAttribute(`position`,new ir(x,3)),b.setAttribute(`normal`,new ir(S,3)),b.setAttribute(`color`,new ir(C,3));let T=new K(b,new R({vertexColors:!0,roughness:.4,emissive:5722698,emissiveIntensity:.3}));T.frustumCulled=!1,T.castShadow=!0,t.add(T);let E=new ge(new gn(.0062,10,8),new ot({color:0xff7a3c}),n2);E.frustumCulled=!1,t.add(E);let D=(e,t,n,r,i,a,o,s,c=0,l=1,u=0)=>{for(let d=0;d<t2;d++){let f=d/t2*2*Math.PI,p=Math.cos(f),m=Math.sin(f),h=(e*95+t*t2+d)*3;S[h]=a*p+c*m,S[h+1]=l*m,S[h+2]=o*p+u*m,x[h]=n+S[h]*s,x[h+1]=r+S[h+1]*s,x[h+2]=i+S[h+2]*s}},O=ah.map(()=>0),k=new cr,A=new B,ee=new a,M=new B,N=Array.from({length:i2},(e,t)=>({x:-t*a2,z:0,px:-t*a2,pz:0})),te=0,ne=.12,re=.12,ie=0,P=0,ae=0,oe=0,F=0,I=0,se=!1,ce=()=>{let e=Math.cos(t.rotation.y),n=Math.sin(t.rotation.y),r=t.position.x,i=t.position.z,a=r-e*th*1.04,o=i+n*th*1.04;(!se||Math.hypot(r-F,i-I)>.3)&&(se=!0,N.forEach((t,r)=>{t.x=t.px=a-e*r*a2,t.z=t.pz=o+n*r*a2})),F=r,I=i;for(let e of N){let t=(e.x-e.px)*.72,n=(e.z-e.pz)*.72;e.px=e.x,e.pz=e.z,e.x+=t,e.z+=n}for(let t=0;t<6;t++){N[0].x=a,N[0].z=o,N[1].x=a-e*a2,N[1].z=o+n*a2;for(let e=2;e<i2;e++){let t=N[e-1],n=N[e],r=n.x-t.x,i=n.z-t.z,a=Math.hypot(r,i)||1e-6,o=(a-a2)/a;n.x-=r*o,n.z-=i*o}}for(let t=0;t<=e2;t++){let a=t/e2*12,o=Math.min(11,Math.floor(a)),s=a-o,c=N[o],l=N[o+1],u=c.x+(l.x-c.x)*s-r,d=c.z+(l.z-c.z)*s-i,f=l.x-c.x,p=l.z-c.z,m=Math.hypot(f,p)||1,h=-p/m,g=f/m;D(n2,t,e*u-n*d,.006+.036*Math.max(0,1-t/9)**1.6,n*u+e*d,e*h-n*g,n*h+e*g,.0072*(1-.78*t/e2))}};return{group:t,hair:T,tips:E,warm(e){re=e},flare(e=1){ne=Math.max(ne,e)},shiver(){oe=1},bump(e,t){r.uDent.value.set(Math.cos(e),-Math.sin(e),0,0),ae=r2(t*.12,.006,.022)},pose(t,i,a=0){te+=i;for(let e of v)e.rotation.z-=a/.035;let o=0,s=0,c=e?0:Math.sin(te*2*Math.PI*.42);for(let n=0;n<n2;n++){let a=t[2*n],l=t[2*n+1],u=l>0,d=Math.abs(l),f=n%2?-1:1,p=r.uRoot.value;O[n]+=((u?ih-d:0)-O[n])*Math.min(1,i*20),p[n]+=Math.atan2(Math.sin(a-p[n]),Math.cos(a-p[n]))*Math.min(1,i*20),r.uPress.value[n]=r2(O[n]/.3,0,1),o+=O[n]*Math.sin(a),s+=O[n]*Math.cos(a);let m=r.uPress.value[n],h=Math.cos(a),g=Math.sin(a),_=.95-.3*((h+1)/2)**2,v=1/Math.hypot(h/(th*1.13),g/(th*_))-.003-.02*m,y=v*h,b=-v*g,x=Math.max(d,v+.02),S=u||e?0:.012*Math.sin(te*3.1+n*1.7)+.008*c,C=x*h,w=-x*g,T=-f*O[n]*.8,j=-g,N=-h,ne=.052,re=.055-O[n]*.07+S,ie=(u?.05:.043)+S*.8,P=y+(C-y)*.35+j*T*.35,ae=b+(w-b)*.35+N*T*.35,oe=y+(C-y)*.82+j*T,F=b+(w-b)*.82+N*T;for(let e=0;e<=e2;e++){let t=e/e2,r=1-t,i=r*r*r,a=3*r*r*t,o=3*r*t*t,s=t*t*t,c=r*r*(P-y)+2*r*t*(oe-P)+t*t*(C-oe),l=r*r*re+2*r*t*(ie-ne-.2*re)-t*t*.8*re,u=r*r*(ae-b)+2*r*t*(F-ae)+t*t*(w-F),d=Math.hypot(c,u)||1e-6,f=Math.hypot(d,l);D(n,e,i*y+a*P+o*oe+s*C,i*ne+a*(ne+re)+o*(ie+re*.8)+s*ie,i*b+a*ae+o*F+s*w,u/d,-c/d,.0036*(1-.8*t)+3e-4,-c*l/(d*f),d/f,-u*l/(d*f))}E.setMatrixAt(n,k.compose(A.set(C,ie,w),ee,M.setScalar(u?.55+m:1e-4)))}ce();let l=Math.min(1,i*5);ie+=(r2(o*.24,-.09,.09)-ie)*l,P+=(r2(s*.22,-.05,.12)-P)*l,oe*=Math.exp(-i*3.2),ae*=Math.exp(-i*4.5),r.uDent.value.w=ae,n.rotation.set(-ie+(e?0:oe*.05*Math.sin(te*61)),0,-P),n.position.y=e?0:oe*.002*Math.sin(te*47),ne+=(re-ne)*Math.min(1,i*1.6),r.uHeart.value=ne*(1+.16*c),r.uBreath.value=c,b.attributes.position.needsUpdate=b.attributes.normal.needsUpdate=!0,E.instanceMatrix.needsUpdate=!0}}}var s2=(e,t,n)=>e+(t-e)*n,c2=(e,t,n)=>Math.max(t,Math.min(n,e)),l2=e=>e-2*Math.PI*Math.round(e/(2*Math.PI)),u2=e=>e*e*e*(e*(6*e-15)+10),Z=e=>document.getElementById(e),d2=new URLSearchParams(location.search),f2=(e,t,n)=>Math.max(t,Math.min(n,e)),p2=(e,t,n)=>e+(t-e)*n,m2=e=>e<0?0:e>1?1:e*e*(3-2*e),h2=mm().w,g2=mm().d,_2=matchMedia(`(prefers-reduced-motion: reduce)`).matches,e4=e=>e-2*Math.PI*Math.round(e/(2*Math.PI)),t4=9,Q=mm(),n4=function(e=()=>new AudioContext){let t=null,n=!1,r,i,a=null,o=!1,s=0,c,l=()=>{if(t)return;t=e(),r=t.createGain(),r.gain.value=o?0:.6;let n=t.createDynamicsCompressor();r.connect(n).connect(t.destination);let s=t.sampleRate*1.6|0,l=t.createBuffer(2,s,t.sampleRate);for(let e=0;e<2;e++){let t=l.getChannelData(e),n=0;for(let e=0;e<s;e++)n+=.25*(Math.random()*2-1-n),t[e]=n*(1-e/s)**4}i=t.createConvolver(),i.buffer=l;let u=t.createGain();u.gain.value=.7,i.connect(u).connect(r),c=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let d=c.getChannelData(0);for(let e=0;e<d.length;e++)d[e]=Math.random()*2-1;let f=t.createOscillator(),p=t.createOscillator(),m=t.createBiquadFilter(),h=t.createGain();f.type=`triangle`,p.type=`sine`,f.frequency.value=74,p.frequency.value=111,m.type=`lowpass`,m.frequency.value=260,h.gain.value=0,f.connect(m),p.connect(m),m.connect(h).connect(r),f.start(),p.start(),a={motor:f,third:p,g:h}},u=e=>{let n=t.createStereoPanner();return n.pan.value=Math.max(-.8,Math.min(.8,e)),n.connect(r),n.connect(i),n},d=(e,n,a,o=0,s=`sine`,c=null)=>{let l=t.currentTime+o,u=t.createOscillator(),d=t.createGain();u.type=s,u.frequency.setValueAtTime(e,l),d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(n,l+.002),d.gain.exponentialRampToValueAtTime(1e-4,l+a),u.connect(d),c?d.connect(c):(d.connect(r),d.connect(i)),u.start(l),u.stop(l+a+.02)},f=(e,n,a,o=0,s=1,l=null,u=.001)=>{let d=t.currentTime+o,f=t.createBufferSource(),p=t.createBiquadFilter(),m=t.createGain();f.buffer=c,p.type=`bandpass`,p.frequency.value=n,p.Q.value=s,m.gain.setValueAtTime(0,d),m.gain.linearRampToValueAtTime(e,d+u),m.gain.exponentialRampToValueAtTime(1e-4,d+a),f.connect(p).connect(m),l?m.connect(l):(m.connect(r),m.connect(i)),f.start(d,Math.random()*1.5,a+.05)},p=()=>t&&!o&&t.state===`running`,m=(e,t)=>e+Math.random()*(t-e),h={wall:(e,t)=>{f(.3*e,m(620,820),.03,0,.8,t),d(m(112,130),.05*e,.045,0,`sine`,t)},door:(e,t)=>{d(m(182,196),.12*e,.16,0,`triangle`,t),d(m(300,312),.05*e,.1,0,`sine`,t),f(.08*e,900,.03,0,1.5,t)},wood:(e,t)=>{let n=m(820,980);d(n,.075*e,.075,0,`triangle`,t),d(n*2.71,.035*e,.045,0,`sine`,t),f(.07*e,2800,.012,0,1.5,t)},cloth:(e,t)=>{f(.3*e,m(300,420),.13,0,.7,t,.02),f(.05*e,3200,.09,0,.8,t,.02)},leaf:(e,t)=>{for(let n=0;n<4;n++)f(m(.16,.3)*e,m(4200,7600),m(.02,.05),n*m(.012,.03),2.2,t,.004)},clay:(e,t)=>{let n=m(1720,1850);d(n,.05*e,.22,0,`sine`,t),d(n*1.51,.022*e,.13,0,`sine`,t),f(.05*e,3600,.012,0,2,t)}};return{prepare:l,start(){l(),n=!0,t.state!==`running`&&t.resume()},get playing(){return n&&!o},touch(e,n,r){!p()||t.currentTime-s<.034||(s=t.currentTime,(h[e]??h.wall)(1.1+1.5*n,u(r)))},drive(e){a&&(a.g.gain.setTargetAtTime(p()?.05*e:0,t.currentTime,.08),a.motor.frequency.setTargetAtTime(62+22*e,t.currentTime,.1),a.third.frequency.setTargetAtTime(93+33*e,t.currentTime,.1))},bump(e){p()&&(f(.4,190,.12),d(96,.16*Math.min(1,e*4),.14))},think(){p()&&(d(659.3,.022,.5),d(987.8,.014,.7,.09))},set(){p()&&(f(.25,240,.12),d(120,.12,.12))},click(){p()&&(f(.5,2100,.03,0,1.5),d(210,.14,.06),f(.3,1400,.03,.055,1.5))},snap(e,t=1.5){if(!p())return;let n=t-.04;for(let n=0;n<90;n++){let n=.05+Math.random()**.8*t;d(m(500,2200),.018+.01*e,.07,n,`triangle`)}d(49,.22,1.1,n),f(.35,120,.4,n,.8),[98,146.8,220,293.7,370].forEach((e,t)=>d(e,.11,3.2,n+t*.03))},known(){p()&&[196,293.7].forEach((e,t)=>d(e,.1,1.9,t*.18))},rise(e){p()&&(f(.12,260,.2,0,.8,null,.03),d([220,246.9,293.7,329.6,370,440][e%6],.05,.9))},get muted(){return o},mute(e){o=e,t&&r.gain.setTargetAtTime(e?0:.6,t.currentTime,.04)}}}(),r4=()=>new Promise(e=>setTimeout(e)),i4=d2.get(`pace`)===`film`,a4=_2?[3,3]:[3,5],o4={3:`three`,5:`five`},s4=i4?{rest:5,each:.85,after:.5,part:[2.3,2.2],last:7}:{rest:3.1,each:.5,after:.4,part:[1,1.7],last:3},c4=new up({antialias:!0});c4.setPixelRatio(Math.min(devicePixelRatio,2)),c4.shadowMap.enabled=!0,c4.shadowMap.type=1,c4.debug.checkShaderErrors=!1,c4.toneMapping=4,document.body.prepend(c4.domElement),await r4();var l4=new ei,u4=new G(723983),d4=new G(2761245);l4.background=u4.clone(),l4.fog=new _r(u4.clone(),30,60),l4.environment=new pa(c4).fromScene(new dp,.04).texture,await r4();var f4=new ee(26,1,.5,60),p4=function(e,t,n){let r=new ee(26,1,.5,60),i=new B,a={pos:new B,aim:new B,fov:26,ox:0,oy:0},o={pos:new B,aim:new B,fov:40,ox:0,oy:0},s=null,c=.34,l=0,u=0,d=0,f=1,p=1,m=0,h=0,g=new B;return{whole(e,t,n,o,s,c,l,u,d=18,f=.3){let p=i.set(Math.sin(c)*Math.cos(l),Math.sin(l),Math.cos(c)*Math.cos(l)).clone(),m=new B,h=3,g=44,_;r.aspect=e/t,r.updateProjectionMatrix();for(let i=0;i<22;i++){let i=(h+g)/2;r.position.copy(p).multiplyScalar(i),r.lookAt(0,0,0),r.updateMatrixWorld(),_=[9,-9,9,-9];for(let[e,t]of s)for(let n of[0,t<0?Math.max(u,f):f])m.set(e,n,t).project(r),_=[Math.min(_[0],m.x),Math.max(_[1],m.x),Math.min(_[2],m.y),Math.max(_[3],m.y)];(_[1]-_[0])*e/2<e-2*d&&(_[3]-_[2])*t/2<t-n-o?g=i:h=i}a.pos.copy(r.position),a.aim.set(0,0,0),a.ox=(_[0]+_[1])/2*e/2,a.oy=-(_[2]+_[3])/2*t/2+(o-n)/2,a.size=[(_[1]-_[0])*e/2,(_[3]-_[2])*t/2]},behind(e,t,n,r,i,a,l,u,d,f,p,m){s===null&&(s=r,g.set(t,0,n)),s+=l2(r-s)*Math.min(1,e*1.5),g.x+=(t-g.x)*Math.min(1,e*7),g.z+=(n-g.z)*Math.min(1,e*7),h+=((i||0)*.42-h)*Math.min(1,e*1.2);let _=.92*Math.max(1,(1.15/(l/u))**.62),v=s-h+p,y=-Math.cos(v),b=Math.sin(v),x=.3+.14*c2(m*3,-.6,3);for(let e=.28;e<=1.3;e+=.08)for(let t of[-.07,0,.07]){let n=a(g.x+y*_*e-b*t,g.z+b*_*e+y*t);n>.05&&(x=Math.max(x,Math.min(.98,.08+(n-.02)/Math.min(1,e))))}c+=(x-c)*Math.min(1,e*(x>c?3.2:.8)),o.pos.set(g.x+y*_,c,g.z+b*_),o.aim.set(g.x-y*.2,.09,g.z-b*.2),o.oy=(f-d)/2,o.fov=40},go(e,t){e!==d&&(u=l,d=e,f=0,p=Math.max(.001,t))},still(e){l=u=d=e,f=1,s=null,m=0},get near(){return l},get over(){return u2(c2(m,0,1))},get size(){return a.size},set(t,n,r,s){f<1&&(f=Math.min(1,f+t/p),l=s2(u,d,u2(f))),m+=(s-m)*Math.min(1,t*.9);let c=l;e.position.lerpVectors(a.pos,o.pos,c);let h=i.lerpVectors(a.aim,o.aim,c);e.fov=s2(26,o.fov,c),e.aspect=n/r,e.near=s2(.5,.05,c),e.lookAt(h),e.setViewOffset(n,r,s2(a.ox,0,c),s2(a.oy,o.oy,c),n,r),e.updateProjectionMatrix(),e.updateMatrixWorld()}}}(f4,h2,g2),m4=((e,t,n,r,i)=>{let a=new en(e,0);return a.position.set(t,n,r),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-4.2,right:i,top:i,bottom:-4.2,near:.5,far:22}),a.shadow.bias=-6e-4,a.shadow.normalBias=.012,a.shadow.radius=5,l4.add(a,a.target),a})(0xdfe8ff,-5.2,3,-3.4,4.2),h4=new y(0xffdfb8,6965812,0);l4.add(h4);var g4=new C(0xffbe7d,0,8,1.2,.75,1.7);g4.position.set(.5,2.2,.1),g4.target.position.set(.1,0,-.05),g4.castShadow=!0,g4.shadow.mapSize.set(2048,2048),g4.shadow.camera.near=.6,g4.shadow.camera.far=5,g4.shadow.bias=-8e-4,g4.shadow.normalBias=.012,g4.shadow.radius=6;var _4=new de,e3=new de,t3=new de,n3=new de;_4.add(t3),e3.add(n3),t3.position.set(-h2/2,0,g2/2),n3.position.copy(t3.position),l4.add(_4,e3),_4.add(g4,g4.target);var r3=new de;t3.add(r3),t0(`room`)?n0().then(e=>{let t=u1(e,[h2+.18,g2+.21],.87);t.position.set(h2/2,0,-g2/2+.015),r3.add(t)}):r3.add(pv(Q)),await r4();var i3=[];for(let e of Q.things){let t=m0(e.kind);h0(t,e),t3.add(t),i3.push(t),await r4()}var a3=function(e){let t=new de,n=new Float32Array(eg),r=new Float32Array(eg),i=new Float32Array(eg),a=new Float32Array(eg),o=new Float32Array(eg),s=new Float32Array(eg),c=new Float32Array(eg),u=new Float32Array(eg),d=new Float32Array(eg*4),f=new Uint8Array(eg),p=new Int32Array(eg),m=new Float32Array(eg),h=new Int32Array(eg).fill(-1),g=new Float32Array(eg),_=null,y=new l(d,176,150,w,ae);y.needsUpdate=!0;let b=new Float32Array(eg),x=new Float32Array(eg),C=new Uint8Array(eg*4),T=new l(C,176,150,w);T.needsUpdate=!0;let E=!1,D=[0,0],k=e=>{let t=x[e];if(t<1e-5)return 0;let n=b[e]/t-.2,r=tg(1.2,2.4,Math.abs(n)/.08*Math.sqrt(t));return n>0?r:-r},A=new Uint8Array(eg*4),j=new l(A,176,150,w);j.magFilter=j.minFilter=lt,j.needsUpdate=!0;let ee=.0125,M=[[ee*.84,0],[ee*.84,.9],[ee*.96,.93],[ee,.955],[ee*.9,.98],[ee*.55,.995],[0,1]].map(([e,t])=>new ar(e,t)),N=new dn(M,10),te=new S;te.index=N.index,te.setAttribute(`position`,N.attributes.position),te.setAttribute(`normal`,N.attributes.normal);let ne=new Float32Array(eg*2),re=new Float32Array(eg),ie=new Float32Array(eg*3);for(let t=0;t<150;t++)for(let n=0;n<176;n++){let r=t*176+n;ne[2*r]=(n+.5)/176,ne[2*r+1]=(t+.5)/150,re[r]=Math.abs(Math.sin(r*127.1+t*311.7)*43758.5453)%1,ie[3*r]=e[0]+(n+.5)*gh,ie[3*r+2]=-(e[1]+(t+.5)*gh)}let P=ie.slice(),oe=9e3,F=new hn(new Float32Array(oe*2),2),I=new hn(new Float32Array(oe),1),se=new hn(new Float32Array(oe*3),3),ce=new Int32Array(eg).fill(-1),le=new Int32Array(oe),ue=0,L=!1;for(let e of[F,I,se])e.setUsage(O);te.setAttribute(`cell`,F),te.setAttribute(`dice`,I),te.setAttribute(`offset`,se),te.instanceCount=0;let fe=(e,t)=>{le[e]=t,ce[t]=e,F.array[2*e]=ne[2*t],F.array[2*e+1]=ne[2*t+1],I.array[e]=re[t];for(let n=0;n<3;n++)se.array[3*e+n]=P[3*t+n];L=!0},pe=e=>{ce[e]<0&&ue<oe&&fe(ue++,e)},me=e=>{let t=ce[e];t<0||(ce[e]=-1,t<--ue&&fe(t,le[ue]),L=!0)},he={uPins:{value:y},uSoft:{value:T},uTone:{value:0},uTime:{value:0},uDim:{value:1},uFloor:{value:j},uVeil:{value:1},uWay:{value:new ft(0,0,1,0)},uClear:{value:new ar(1,0)}},ge=(e,t)=>(e.onBeforeCompile=e=>{Object.assign(e.uniforms,he),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 offset;
${ng}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${rg}
transformed += offset;`),t&&(e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPin; varying vec2 vSoft; varying float vUp; uniform float uDim, uTone;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 guess = vec3(0.055, 0.075, 0.105), felt = mix(vec3(0.80, 0.76, 0.68), vec3(0.93, 0.89, 0.80), vPin.z);
        float away = smoothstep(1.8, 4.5, length(vViewPosition)); // from far the colours are fuller, so that a small screen shows them
        felt = mix(felt, mix(mix(vec3(0.07, 0.34, 0.95), vec3(0.02, 0.22, 1.0), away), mix(vec3(1.0, 0.25, 0.012), vec3(1.0, 0.21, 0.0), away), vSoft.x) * mix(0.9, 1.1, vPin.z), uTone * vSoft.y); // cool: it did not give way. warm: it gave way
        diffuseColor.rgb = mix(guess, felt, vPin.y) * mix(0.35, 1.0, smoothstep(0.0, 0.9, vUp)) ; diffuseColor.rgb *= uDim;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += mix(vec3(1.0, 0.23, 0.05) * 2.2, vec3(1.0, 0.80, 0.56) * 0.5, uTone) * vPin.x * vPin.x * smoothstep(0.1, 1.0, vUp); // a fresh touch: a pale light, because orange has a meaning
        totalEmissiveRadiance += diffuseColor.rgb * uTone * vPin.y * smoothstep(0.0, 0.9, vUp) * mix(0.4, 0.95, away * vSoft.y);`))},e),_e=ge(new R({roughness:.38,metalness:.15}),!0),et=new K(te,_e);et.customDepthMaterial=ge(new mr({depthPacking:_n}),!1),et.frustumCulled=!1,et.castShadow=et.receiveShadow=!0,t.add(et);let tt=176*gh,nt=150*gh,rt=new R({color:0xffffff,roughness:.95,metalness:0,transparent:!0});rt.onBeforeCompile=e=>{Object.assign(e.uniforms,he),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vAt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAt = uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vAt; uniform sampler2D uFloor; uniform float uDim, uVeil, uTone;`).replace(`#include <color_fragment>`,`float away = smoothstep(1.8, 4.5, length(vViewPosition)); vec4 seen = texture2D(uFloor, vAt); vec2 q = fract(vAt * vec2(176.0, 150.0)) - 0.5; float dot0 = 1.0 - smoothstep(0.20, 0.32, length(q));
        diffuseColor.rgb = mix(mix(vec3(0.030, 0.034, 0.042), vec3(0.052, 0.072, 0.105), uTone), mix(vec3(0.17, 0.175, 0.185), mix(vec3(0.27, 0.34, 0.43), vec3(0.20, 0.21, 0.235), away), uTone), dot0 * smoothstep(0.1, 0.9, seen.r)); diffuseColor.rgb *= uDim * uDim; diffuseColor.a = uVeil * smoothstep(0.05, 0.6, seen.r);`)};let z=new K(new v(tt,nt).rotateX(-Math.PI/2),rt);z.position.set(e[0]+tt/2,.001,-(e[1]+nt/2)),z.receiveShadow=!0,t.add(z);let it=(t,n)=>{let r=Math.floor((t-e[0])/gh),i=Math.floor((n-e[1])/gh);return r<2||i<2||r>=174||i>=148?-1:i*176+r},at=e=>{let t=n[e],a=r[e],o=tg(.3,.75,t/(t+.05*a+.12))*(1-Math.exp(-t*1.1)),s=o;if(o<.2){let t=f[e]===2?.36:Math.min(.3,i[e]*.45)*+(a<.4);t>.03&&(s=Math.max(s,t))}return[s,+(o>.15)]};return{group:t,dim(e){he.uDim.value=e},clearWay(e,t,n,r){he.uClear.value.y=r,n&&(he.uWay.value.set(e,t,n.x,n.z),he.uClear.value.x=n.y)},tone(e){he.uTone.value=e},soft(t,n,r,i,a=null){let o=it(t,n);if(o<0)return;E=!0;let s=i-(a?a[1]:0),c=r*i-(a?a[0]*a[1]:0),l=o%176,u=o/176|0;for(let r=Math.max(0,u-4);r<=Math.min(149,u+4);r++)for(let i=Math.max(0,l-4);i<=Math.min(175,l+4);i++){let a=e[0]+(i+.5)*gh-t,o=e[1]+(r+.5)*gh-n,l=Math.exp(-(a*a+o*o)/.0098),u=r*176+i;x[u]+=s*l,b[u]+=c*l}},hue(e,t){let n=it(e,t);return n<0?0:k(n)},hues(e,t,n=0){if(!n)return D;let r=[0,0],i=it(e,t),a=Math.ceil(n/gh);if(i<0)return r;let o=i%176,c=i/176|0;for(let e=Math.max(0,c-a);e<=Math.min(149,c+a);e++)for(let t=Math.max(0,o-a);t<=Math.min(175,o+a);t++){let n=e*176+t,i=s[n]>.1&&(t-o)**2+(e-c)**2<=a*a?k(n):0;Math.abs(i)>.7&&r[i>0?0:1]++}return r},clear(e=!1){if(b.fill(0),x.fill(0),n.fill(0),r.fill(0),i.fill(0),o.fill(0),g.fill(0),h.fill(-1),e){_=null,P.set(ie),he.uVeil.value=1;for(let e of[a,s,c,u,m,d,A])e.fill(0);E=!0,f.fill(0),ce.fill(-1),ue=0,L=!0}},free(e,t){let n=it(e,t);n>=0&&(r[n]+=.5,r[n+1]+=.12,r[n-1]+=.12,r[n+176]+=.12,r[n-176]+=.12)},touch(t,r,i,s=0,c=-1){let l=it(t,r);if(l<0)return;let u=l%176,d=l/176|0;for(let l=d-1;l<=d+1;l++)for(let d=u-1;d<=u+1;d++){let u=e[0]+(d+.5)*gh-t,f=e[1]+(l+.5)*gh-r,p=Math.exp(-(u*u+f*f)/.0011),m=l*176+d;n[m]+=p,o[m]+=p*i,p>g[m]&&(g[m]=p,h[m]=c),s&&(a[m]=Math.max(a[m],s*p))}},warm(e,t,n){let r=it(e,t);if(r>=0)for(let e of[r,r+1,r-1,r+176,r-176])a[e]=Math.max(a[e],e===r?n:n*.6)},guess(e,t,n,r,a=-1){for(let o=-.22;o<=.221;o+=.04){let s=it(e-r*o,t+n*o);s>=0&&(i[s]+=.1*(1-Math.abs(o)/.26),h[s]<0&&(h[s]=a))}},enclosed(){f.fill(1);let e=0,t=0,i=e=>{f[e]&&n[e]<.35&&r[e]<.3&&(f[e]=0,p[t++]=e)};for(let e=0;e<176;e++)i(e),i(26399-e);for(let e=0;e<150;e++)i(e*176),i(e*176+176-1);for(;e<t;){let t=p[e++],n=t%176;n>0&&i(t-1),n<175&&i(t+1),t>=176&&i(t-176),t<26224&&i(t+176)}for(let e=0;e<eg;e++)(n[e]>=.35||r[e]>=.3)&&(f[e]=0);for(let n=0;n<eg;n++)if(f[n]===1){e=t=0,p[t++]=n,f[n]=2;let r=e=>{f[e]===1&&(f[e]=2,p[t++]=e)};for(;e<t;){let t=p[e++],n=t%176;n>0&&r(t-1),n<175&&r(t+1),t>=176&&r(t-176),t<26224&&r(t+176)}if(t<40)for(let e=0;e<t;e++)f[p[e]]=3}},get held(){return!!_},hold(e){_=[];for(let t=0;t<ue;t++){let n=le[t],r=h[n];if(r<0||!e[r]){_.push([n,-1,0,0]);continue}let[i,a,o]=e[r],s=Math.cos(o),c=Math.sin(o),l=ie[3*n]-i,u=-ie[3*n+2]-a;_.push([n,r,s*l+c*u,-c*l+s*u])}},slide(e,t,n,r){he.uVeil.value=r;let i=e.map(([e,t,n])=>[e,t,Math.cos(n),Math.sin(n)]);for(let[e,r,o,s]of _){if(r<0)continue;let[c,l,u,d]=i[r];P[3*e]=c+u*o-d*s,P[3*e+2]=-(l+d*o+u*s);let f=(r-t)/n;f>-3&&f<3&&(a[e]=Math.max(a[e],1.15*Math.exp(-f*f)));let p=ce[e];p>=0&&(se.array[3*p]=P[3*e],se.array[3*p+2]=P[3*e+2])}L=!0},land(){_=null,P.set(ie),he.uVeil.value=1;for(let e=0;e<ue;e++)fe(e,le[e]);a.fill(0);for(let e=0;e<eg;e++){let[t,n]=at(e);n?(s[e]=t*_h*.94,c[e]=1.1,u[e]=1,a[e]=.42,pe(e)):s[e]&&(s[e]=c[e]=u[e]=0,me(e)),m[e]=Math.min(1,r[e]*.8),A[4*e]=255*m[e],d[4*e]=s[e],d[4*e+1]=a[e],d[4*e+2]=u[e],d[4*e+3]=0}},settle(e,t,i){he.uTime.value=i?0:t;let l=Math.min(e,1/30);for(let e=0;e<eg;e++){let t=n[e],i=r[e],f,p;if(_){if(s[e]===0)continue;h[e]<0&&(c[e]=0,s[e]*=Math.exp(-l*9),s[e]<.003&&(s[e]=0,me(e))),a[e]*=Math.exp(-l*4);let t=4*e;d[t]=s[e],d[t+1]=a[e],d[t+3]*=Math.exp(-l*5);continue}if([f,p]=at(e),s[e]===0&&f<.01&&m[e]>=Math.min(1,i)&&m[e]-.8*i<.004)continue;f*=_h,c[e]+=((f-s[e])*190-c[e]*17)*l,s[e]+=c[e]*l,f===0&&Math.abs(s[e])<.002&&Math.abs(c[e])<.01&&(s[e]=c[e]=0),s[e]>.001?pe(e):s[e]===0&&me(e),u[e]+=(p-u[e])*Math.min(1,l*9),a[e]*=Math.exp(-l*1.5),m[e]+=(Math.min(1,i*.8)-m[e])*Math.min(1,l*5);let g=4*e;d[g]=s[e],d[g+1]=a[e],d[g+2]=u[e],d[g+3]=t>.05?Math.min(1,o[e]/t):0,A[g]=255*m[e]}if(E){E=!1,D=[0,0];for(let e=0;e<eg;e++){let t=k(e);C[4*e]=t>0?255:0,C[4*e+1]=255*Math.abs(t),s[e]>.1&&Math.abs(t)>.7&&D[t>0?0:1]++}T.needsUpdate=!0}if(L){L=!1,te.instanceCount=ue;for(let e of[F,I,se])e.needsUpdate=!0}y.needsUpdate=j.needsUpdate=!0},height(e,t){let n=it(e,t);return n<0?0:Math.max(s[n],s[n+1],s[n-1],s[n+176],s[n-176])},stats(){let e=0,t=0;for(let n=0;n<eg;n++)s[n]>.02&&(u[n]>.5?e++:t++);return{felt:e,guess:t}}}}([h2/2-176*gh/2,g2/2-150*gh/2]);n3.add(a3.group);var o3=+(d2.get(`tone`)??1),s3=0;await r4();var c3=o2(_2),l3=o2(_2);t3.add(c3.group),n3.add(l3.group),e3.visible=!1;var u3=(e,t,n,r)=>{e.position.set(t,0,-n),e.rotation.y=r},d3=Q.door,f3=Math.cos(d3.a),p3=Math.sin(d3.a),m3=(e,t)=>[d3.x+f3*e-p3*t,d3.y+p3*e+f3*t];u3(c3.group,d3.x,d3.y,d3.a);var h3=function(){let e=new dr({vertexColors:!0,roughness:.95,sheen:.7,sheenRoughness:.5,sheenColor:new G(0xb9a894)}),t=new de,n=e=>3.7-e*4.35,r=[],i=[];for(let e=0;e<=1.001;e+=.125){let t=n(e),i=.078-.012*e;r.push([Math.cos(t)*i,.058-.012*e+(e>.8?-.004:0),Math.sin(t)*i,.06+.022*Math.sin(Math.PI*Math.min(1,e*1.15))-.016*e])}for(let e=0;e<=1.001;e+=.2){let t=3.55+e*2.1,n=.118+.012*Math.sin(e*3);i.push([Math.cos(t)*n,.02,Math.sin(t)*n,.0165-.005*e])}let a=(e,t)=>{n_(e,5984842);let n=e.attributes.position,r=e.attributes.color;for(let e=0;e<n.count;e++){let i=Math.atan2(n.getZ(e),n.getX(e)),a=n.getY(e),o=1-.55*Math.max(0,Math.sin(i*t+a*22))**3,s=a<.035?1.5:1;r.setXYZ(e,r.getX(e)*o*s,r.getY(e)*o*s,r.getZ(e)*o*s)}return e};t.add(...i_([[e,[a(e_(r,64,22,.86),13),a(e_(i,36,10),15)]]]).children);let o=new de,s=e=>n_(new it(.0175,.034,12).scale(1,1,.45).rotateZ(-e*.28).translate(e*.027,.047,-.004),4866619),c=n_(new gn(.0445,26,20).scale(1.05,.9,1),5984842),l=n_(new gn(.019,16,12).scale(1.15,.75,.9).translate(0,-.013,.036),0xcdbca6),u=n_(new gn(.0048,8,8).translate(0,-.005,.053),0xb06a5c);o.add(...i_([[e,[c,s(1),s(-1),l,u]]]).children);let d=[-1,1].map(e=>{let t=new K(new gn(.0074,12,8),new R({color:0xd9b84a,roughness:.2,emissive:6965776}));return t.position.set(e*.0185,.008,.0385),t.scale.set(1,.12,.5),o.add(t),t}),f=n(1.02),p=Math.cos(f)*.086,m=Math.sin(f)*.086;o.position.set(p,.05,m),t.add(o);let h=0,g=0,_=Math.atan2(-Math.sin(f-1.2),Math.cos(f-1.2))+Math.PI/2,v=null;return e0&&h1(`cat`).then(e=>{t.clear(),v=gv(t,e)}).catch(()=>{}),{group:t,pose(e,n,r=0){if(g+=e,h+=(+!!n-h)*Math.min(1,e*2.6),v)return v(h,g,r);let i=1+.035*Math.sin(g*1.5);t.children[0].scale.set(1,i,1),o.position.y=.05+.052*h;let a=r-_;o.rotation.set(.42*(1-h)+.08,_+Math.atan2(Math.sin(a),Math.cos(a))*h,.34*(1-h),`YXZ`);for(let e of d)e.scale.y=.12+.95*h}}}(),g3=null;function _3(){let e=g3&&i3.includes(g3)?g3:g3=i3.find(e=>mv[e.userData.kind])??null;if(h3.group.removeFromParent(),e){let[t,n,r,i]=mv[e.userData.kind],a=m1(e,t,r);h3.group.position.set(t,a===null?n:f2(a-.004,n-.1,n+.25),r),h3.group.rotation.y=i,e.add(h3.group)}}_3(),c1(e=>{e===g3&&_3()});var e6=new K(new rn(.05,4,g2+3),new ot({colorWrite:!1,depthWrite:!1}));e6.position.set(h2/2+.3,2,0),e6.castShadow=!0,e3.add(e6);var t6=Array.from({length:4},()=>{let e=new x(o3?0xffdcb4:0xff7a3a,0,.75,1.6);return n3.add(e),e}),n6=0,r6=0,i6=(e,t,n)=>{if(rS-r6<.09)return;r6=rS;let r=t6[n6++%t6.length];r.position.set(e,.2,-t),r.intensity=(.16+.3*n)*(ab<2?2.2:1)},a6=(...e)=>{let t=e.some(e=>Z(e).contains(document.activeElement));for(let t of e)Z(t).hidden=!0;t&&Z(`go`).focus({preventScroll:!0})},o6=[],s6=0,c6=``,l6=null,u6=`Orange gave way. Blue did not.`,d6=`First it keeps one side to the wall.`,f6=(e,t=0,n=!1)=>{n&&(o6=[],s6=0,h6.hush()),o6.length<2&&o6.push([e,Math.max(t,ey(e)*(pb()?.8:1))])};function p6(e){s6-=e;let t=Z(`line`);if(l6&&(l6.in-=e)<=0&&(c6===l6.text&&(l6.put(),t.style.opacity=1),l6=null),!(s6>0)){if(o6.length&&(!h6.busy||!i4&&o6[0][0]===u6)){let[e,n]=o6.shift();s6=n,c6=e;let r=()=>o3&&e===u6?_v(t,e):t.replaceChildren(e);if(_2){r(),t.style.opacity=1;return}t.style.opacity=0,l6={in:.16,text:e,put:r}}else c6&&(c6=``,t.style.opacity=0)}}var m6=function(e=14){let t=1,n=1,r=new Float32Array(1),i=1,a=1;return{begin(o,s){i=o,a=s,t=Math.ceil(o/e),n=Math.ceil(s/e),r.length===t*n?r.fill(0):r=new Float32Array(t*n)},line(i,a,o,s,c=1){let l=Math.max(1,Math.ceil(Math.hypot(o-i,s-a)/e));for(let u=0;u<=l;u++){let d=Math.floor((i+(o-i)*u/l)/e),f=Math.floor((a+(s-a)*u/l)/e);d>=0&&f>=0&&d<t&&f<n&&(r[f*t+d]=Math.max(r[f*t+d],c))}},rect(i,a,o,s,c=1){for(let l=Math.max(0,Math.floor(a/e));l<=Math.min(n-1,Math.floor(s/e));l++)for(let n=Math.max(0,Math.floor(i/e));n<=Math.min(t-1,Math.floor(o/e));n++)r[l*t+n]=Math.max(r[l*t+n],c)},share(i,a,o,s){let c=0,l=0;for(let u=Math.floor(a/e);u<=Math.floor(s/e);u++)for(let a=Math.floor(i/e);a<=Math.floor(o/e);a++)l++,a>=0&&u>=0&&a<t&&u<n&&(c+=r[u*t+a]);return c/Math.max(1,l)},name(e,t,n,r,o,s,c,l,u=null){let d=i-8,f=a-l-6,p=(e,t,n)=>{let r=1e9;for(let[i,a]of e)r=Math.min(r,Math.hypot(Math.max(0,Math.abs(i-t)-o/2),Math.max(0,Math.abs(a-n)-s/2)));return r},m=null,h=1e9,g=r?Math.hypot(r[0]-e[0],r[1]-e[1]):0;for(let i=-1;i<48;i++){let a=i%12*Math.PI/6,l=i<0?0:Math.cos(a),_=i<0?0:Math.sin(a),v=0;if(i>=0){for(let[n,r]of t)v=Math.max(v,(n-e[0])*l+(r-e[1])*_);v+=[7,18,32,56][Math.floor(i/12)]+Math.min(o/2/Math.max(.001,Math.abs(l)),s/2/Math.max(.001,Math.abs(_)))}let y=Math.max(8+o/2,Math.min(d-o/2,e[0]+l*v)),b=Math.max(c+s/2,Math.min(f-s/2,e[1]+_*v)),x=p(t,y,b),S=p(n,y,b),C=g>6&&i>=0?.8*(1-(l*(r[0]-e[0])+_*(r[1]-e[1]))/g):.35,w=9*this.share(y-o/2,b-s/2,y+o/2,b+s/2)+.012*x+(x>38?1.5:0)+(S<=x?4:S<x+14?1.2:0)+C*Math.min(1,g/40)+(u?.004*Math.hypot(y-u[0],b-s/2-u[1]):0);w<h&&(h=w,m={at:[y,b-s/2],own:x,other:S})}return m},beside(e,t,n,r,o,s,c,l=null,u=!1,d=0){let f=null,p=1e9,m=0,h=i-12,g=a-c-8;for(let i of o)for(let[a,c]of[...u&&i===o[0]?[[0,0]]:[],[0,-1],[-.7,-1],[.7,-1],[-1,0],[1,0],[0,1]]){let[o,u]=Array.isArray(i)?i:[i,i],_=a===0&&c===0?[e,t-r/2]:[e+a*(o+(c?0:n/2)),c<0?t-u-r:c>0?t+u:t-r/2],v=Math.max(12+n/2,Math.min(h-n/2,_[0])),y=Math.max(s,Math.min(g-r,_[1])),b=(d?30:9)*this.share(v-n/2,y,v+n/2,y+r)+.016*Math.hypot(v-_[0],y-_[1])+.12*m++/3+(l?.0035*Math.hypot(v-l[0],y-l[1]):0);b<p&&(p=b,f=[v,y])}if(d)for(let i=0;i<=8;i++)for(let a=0;a<=6;a++){let o=12+n/2+(h-12-n)*i/8,c=s+(g-r-s)*a/6,u=.5+30*this.share(o-n/2-6,c-4,o+n/2+6,c+r+4)+.004*Math.hypot(o-e,c+r/2-t)+(l?.0035*Math.hypot(o-l[0],c-l[1]):0);u<p&&(p=u,f=[o,c])}return d&&2.2+(l?.0035*Math.hypot(i/2-l[0],d-r-l[1]):0)<p&&(f=[i/2,d-r]),f}}}(),h6=function(e,t,n){let r=new Map,i=t=>{let n=document.createElement(`p`);return n.className=t,n.style.opacity=0,e.append(n),n},a=i(`whisper new`),o=e=>Math.max(0,Math.min(1,e)),s=0,c=0,l=9,u=null,d=null,f=0,p=[],m=0,h=e.querySelector(`svg`),g=(e,t,n)=>e?[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n]:t,_=(e,t)=>{e.style.transform=`translate(-50%, 0) translate(${t[0].toFixed(1)}px, ${t[1].toFixed(1)}px)`},v=(e,t)=>{let n=t.toFixed(2);e.dataset.see!==n&&(e.dataset.see=n,e.style.opacity=n)},y=(e,t)=>{if(!(t>.02&&e.pins?.length&&e.text&&(e.own>22||e.other<e.own+14))){e.line?.setAttribute(`opacity`,0),e.tied=!1;return}e.line||(e.line=document.createElementNS(`http://www.w3.org/2000/svg`,`line`),h.append(e.line)),e.tied=!0;let n=e.el.offsetWidth/2-4,r=e.el.offsetHeight/2,i=e.spot[0],a=e.spot[1]+r,o=e.mid[0]-e.base[0],s=e.mid[1]-e.base[1],c=null,l=1e9;for(let[t,u]of e.pins){let e=[t+o,u+s],d=Math.hypot(Math.max(0,Math.abs(e[0]-i)-n),Math.max(0,Math.abs(e[1]-a)-r));d<l&&(l=d,c=e)}let u=Math.max(i-n,Math.min(i+n,c[0])),d=Math.max(a-r,Math.min(a+r,c[1]));for(let[n,r]of[[`x1`,u],[`y1`,d],[`x2`,c[0]],[`y2`,c[1]],[`opacity`,t*.9]])e.line.setAttribute(n,r.toFixed(2))};return{list:r,get busy(){return c>0},get text(){return c>0?a.textContent.replace(`
`,` `):``},hear(e,t,n=new Set){let a=new Set(e.map(e=>e.id));for(let[e,t]of r)a.has(e)||(t.el.remove(),t.line?.remove(),r.delete(e));for(let t of e){let e=r.get(t.id);e||(e={el:i(`whisper`),said:void 0,see:0,on:!1},r.set(t.id,e)),e.o=t,e.twin=n.has(t.id)}for(let e of t)p=p.filter(t=>t.id!==e),p.push({id:e,at:m})},show(e,{at:i,pins:h,me:b,quiet:x,names:S,top:C,low:w,home:T,size:E,survey:D}){m+=e,f-=e;let O=f<0;O&&(b||S>0)&&(f=.25,D());let k=!1;if(c>0)c-=e,l+=e;else if(!x&&b)for(p=p.filter(e=>m-e.at<6&&r.has(e.id));p.length&&!k;){let e=p.pop(),t=r.get(e.id),i=t.twin?``:my(t.o,t.said);i&&(t.said=t.o.kind??null,_v(a,i.replace(/([.:]) /,`$1
`)),c=n(i)+.2,l=s=0,u=d=null,k=!0)}if(c>0&&b){let n=a.offsetWidth,r=a.offsetHeight;(!d||O)&&(d=t.beside(b[0],b[1],n,r,[b[2],(b[2]+b[3])/2,b[3]],C,w,d,!1,T?.()??0)),O&&t.rect(d[0]-n/2,d[1],d[0]+n/2,d[1]+r);let i=u&&Math.hypot(d[0]-u[0],d[1]-u[1])>70;i&&c<1.2&&(d=u,c=Math.min(c,.25)),s=o(s+(i?-7:5)*e),i&&s>0||(u=i?d:g(u,d,Math.min(1,e*4))),_(a,u),v(a,Math.min(s,c*4))}else v(a,0);let A=c>0&&u?[u[0]-a.offsetWidth/2-6,u[1]-4,u[0]+a.offsetWidth/2+6,u[1]+a.offsetHeight+4]:null;for(let n of r.values()){let r=n.o.kind??null;r!==n.kind&&(n.past=E===`map`&&n.kind&&n.see>.3?uy[n.kind]:``,n.till=m+4,n.kind=r);let a=E===`map`&&m<n.till?n.past:``,o=S>0||n.see>0?i(n.o):null,s=o&&(E===`map`?!n.twin&&(r||a):n.on)?S:0;if(o){let r=E!==`map`&&!n.o.kind?`something`:a&&!n.o.kind?``:hy(n.o);n.text=r||a,_y(n,r,a);let i=n.el.offsetWidth,c=n.el.offsetHeight,l=E===`map`&&h(n.o);if(l){if(!n.goal||O){let e=t.name(o,l.pins,l.others,l.to,i,c,C,w,n.goal&&[n.goal[0]+o[0],n.goal[1]+o[1]]);n.goal=[e.at[0]-o[0],e.at[1]-o[1]],Object.assign(n,{own:e.own,other:e.other,pins:l.pins,base:o}),s>0&&t.rect(e.at[0]-i/2,e.at[1],e.at[0]+i/2,e.at[1]+c)}n.mid=o,n.off=g(n.off,n.goal,Math.min(1,e*6)),n.spot=[o[0]+n.off[0],o[1]+n.off[1]]}else(!n.goal||O)&&(n.goal=t.beside(o[0],o[1],i,c,o[2]??[26,48,84],C,w,n.goal,!0)),O&&t.rect(n.goal[0]-i/2,n.goal[1],n.goal[0]+i/2,n.goal[1]+c),n.spot=g(n.spot,n.goal,Math.min(1,e*6));_(n.el,n.spot),A&&n.spot[0]+i/2>A[0]&&n.spot[0]-i/2<A[2]&&n.spot[1]+c>A[1]&&n.spot[1]<A[3]&&(s=0)}n.see+=(s-n.see)*Math.min(1,e*7),n.see<.01&&(n.see=0),v(n.el,n.see),y(n,E===`map`?n.see:0)}return k},name(e){let t=r.get(e.id);t&&(t.o=e,t.on=!0,t.goal=t.spot=null)},hush(){c=0,p=[]},clear(){for(let e of r.values())e.el.remove(),e.line?.remove();r.clear(),this.hush()}}}(Z(`whispers`),m6,ey),g6=new de;n3.add(g6);var _6=[],eb=e=>{let t=gb[e.n];if(!t)return null;let[n,r]=a8(t,e.lx,e.ly);return{x:n,y:r,a:t.a+e.la+d3.a,k:e.k}},tb=()=>{let e=new Worker(new URL(new URL(`worker-CdldCiTY.js`,import.meta.url).href,``+import.meta.url),{type:`module`});return e.onmessage=({data:e})=>{ib.push(e)},e},nb=tb(),rb=!1,ib=[],ab=0,ob=0,$=`furnish`,sb=0,cb=1,lb=!0,ub=!1,db=2,fb=()=>i4?r8.has(`round`)?2:ab>20?1.5:1:!lb||sb<4?1:a4[+!!r8.has(`round`)],pb=()=>!i4&&lb&&$===`dark`&&sb>4;function mb(){let e=fb(),t=i4||$!==`dark`||sb<4?``:e>1?`Shown ${o4[e]} times faster`:`Shown at normal speed`;Z(`pace`).textContent!==t&&(Z(`pace`).textContent=t,Z(`pace`).hidden=Z(`fast`).hidden=!t,Z(`fast`).textContent=e>1?`Normal speed`:`Faster`)}var hb=new Set,gb=[],_b=[],e8=[],t8=null,n8=null,r8=new Set,i8=0,a8=(e,t,n)=>{let r=Math.cos(e.a),i=Math.sin(e.a);return m3(e.x+r*t-i*n,e.y+i*t+r*n)};function o8(){a3.clear();for(let e of gb){let t=e.free;for(let n=0;n<t.length;n+=2){let r=a8(e,t[n],t[n+1]);a3.free(r[0],r[1])}e.shown=t.length}_b.forEach((e,t)=>{let n=gb[e.n],r=a8(n,e.x,e.y);if(a3.touch(r[0],r[1],e.doubt,0,e.n),e.firm&&a3.soft(r[0],r[1],e.give,e.firm),e.kind===1&&t%2==0){let t=n.a+d3.a,i=Math.cos(t),a=Math.sin(t);a3.guess(r[0],r[1],i*e.nx-a*e.ny,a*e.nx+i*e.ny,e.n)}})}function s8(e){for(let t of e.met)hb.add(t);for(let t of e.nodes)gb.push({...t,shown:0});for(let t of[e.late,e.tail])if(t&&gb[t.i]){let e=gb[t.i];e.free=t.free;for(let n=e.shown;n<t.free.length;n+=2){let r=a8(e,t.free[n],t.free[n+1]);a3.free(r[0],r[1])}e.shown=t.free.length}for(let[t,n,r,i,a,o,s,c]of e.touches){let e={n:t,of:a,lx:n,ly:r,x:n,y:r,doubt:f2((i-3)/15,0,.9),kind:0,nx:0,ny:0};_b.push(e);let l=a8(gb[t],n,r);a3.touch(l[0],l[1],e.doubt,1,t),n4.touch(o,s,-Math.sin(c)),i6(l[0],l[1],s)}for(let[t,n,r]of e.give){let e=_b[t];if(!e||e.firm===r)continue;let i=e.firm?[e.give,e.firm]:null;if(e.give=n,e.firm=r,!a3.held){let t=a8(gb[e.n],e.x,e.y);a3.soft(t[0],t[1],n,r,i)}}for(let[t,n,r,i]of e.faces){let e=_b[t];if(Object.assign(e,{kind:n,nx:r,ny:i}),n===1&&t%2==0){let t=gb[e.n],n=a8(t,e.x,e.y),a=t.a+d3.a,o=Math.cos(a),s=Math.sin(a);a3.guess(n[0],n[1],o*r-s*i,s*r+o*i,e.n)}}for(let t of e.events)p8(t);if(e.turn){let t=e.turn.far,n=t?Math.max(...gb.map((t,n)=>Math.hypot(e.turn.nodes[3*n]-t.x,e.turn.nodes[3*n+1]-t.y))):0,r=!r8.has(`round`),i=t&&n>(r?.03:.12),a=pb()?.6:1,o=r&&p4.near>.5?2.7*a:0,s=2.3*a,c=i?o+(r?1.2:.5)*a+s:0,l=Math.round(Math.abs(e.turn.da)*57.3),u=Math.max(1,Math.round(n*100));t8={t:-c,wait:c,lead:s,felt:i,long:i?(r?2.1:1.6)*(a<1?.8:1):.35,from:gb.map(e=>[e.x,e.y,e.a]),to:e.turn.nodes,same:i?e.turn.same:null,line:r?`It thinks it has been here before.`:`This place feels known too.`,then:l>=4?`So it turned its room by ${l} degrees, and every touch moved with it.`:`So it moved its room by ${u} centimetre${u>1?`s`:``}, and every touch moved with it.`};for(let e=_b.length-1;e>=0;e--)_b[e].doubt=0;i&&(ob=c+t8.long+(r?1.7:.8)*a,r&&(_2||p4.go(0,2.7*a),d8=Math.min(d8,ab+2.2)),o6=[],s6=0,h6.hush(),l3.flare(2.2),r8.add(`round`),c8=n,n4.known())}e.guess&&(_6=e.guess.things,h6.hear(_6,e.guess.news,gy(_6,eb))),e.done&&(l8=[e.events.some(e=>e.what===`known`)])}var c8=0,l8=null,u8=[],d8=1e9,f8=()=>pb()&&ib.some(e=>e.done);function p8({what:e,a:t,v:n}){e===`bump`&&(l3.bump(t,n),n4.bump(n)),f8()||(e===`met`&&!r8.has(`met`)&&(r8.add(`met`),f6(`Something it has not felt yet. It goes all the way round.`)),e===`unsure`&&f6(`It is not sure where it is. It goes back to a wall.`))}function m8(e){ub=!0,ux(),db=2,p4.go(0,2.5),n4.drive(0),f6((e?`It finds nothing more to feel.`:`It would go on looking.`)+(i4?` Turn on the light.`:``),1e9,!0),a6(`fast`,`pace`)}function h8(e){for(cb+=(fb()-cb)*Math.min(1,e*(i4?1.2:3)),mb(),ob>0?ob-=e:(ab+=e*cb,nb.postMessage({at:ab+(ab>6?5*cb:0)}));ob<=0&&ib.length&&ib[0].t<=ab;){let e=ib.shift();e8.push(...e.frames),s8(e)}for(!ib.length&&!ub&&e8.length&&ab>e8.at(-1)[0]+.3&&(ab=e8.at(-1)[0]+.3),t8&&_8(e),l8&&!t8&&ob<=0&&!ib.length&&(m8(l8[0]),l8=null);e8.length>2&&e8[1][0]<=ab;)e8.shift();let t=e8[0],n=e8[1]??t;if(!t)return;let r=n===t?0:f2((ab-t[0])/(n[0]-t[0]),0,1),i=tx(t),a=tx(n),o=p2(i[0],a[0],r),s=p2(i[1],a[1],r),c=i[2]+e4(a[2]-i[2])*r,l=t.slice(9).map((e,t)=>{let i=n[9+t];return t%2&&e*i<0?r<.5?e:i:p2(e,i,r)}),u=n8?Math.hypot(o-n8[0],s-n8[1]):0;n8=[o,s,c],u8=l,u3(l3.group,o,s,c),l3.pose(l,e,u<.1?u:0),n4.drive(f2(u/Math.max(e,.001)/.5/cb,0,1)),(ab>85||pb()&&sb>16.2)&&p4.near>.5&&!r8.has(`round`)&&(p4.go(0,pb()?2:3),d8=ab+3),ex=[p2(t[5],n[5],r),p2(t[6],n[6],r),t[7]+(n[7]-t[7])*r,l],Math.abs(e4(c-ex[2]))*57.3>(pb()?4:7)&&(!i4||r8.has(`hues`))&&!r8.has(`round`)&&!r8.has(`bend`)&&ab>14&&(!pb()||sb<15.4&&s6<=0&&!o6.length&&!h6.busy)&&(r8.add(`bend`),f6(`Its wheels slip a little. It does not notice, so its room begins to bend.`)),o3&&!r8.has(`hues`)&&!t8&&(i4?ab>23.7&&!o6.length&&Math.min(...a3.hues())>7:Math.min(...a3.hues())>=5)&&(r8.add(`hues`),o6.unshift([u6,Math.max(3.2,ey(u6))]),i4||(s6=Math.min(s6,1.35)),!i4&&!r8.has(`wall`)&&(r8.add(`wall`),pb()||f6(d6))),!i4&&ab>13.5&&!r8.has(`wall`)&&!r8.has(`round`)&&!t8&&(r8.add(`wall`),f6(d6)),(i8-=e)<0&&(i8=.4,a3.held||a3.enclosed())}var g8=()=>gb.map(e=>{let[t,n]=m3(e.x,e.y);return[t,n,e.a+d3.a]});function _8(e){let t=t8,n=t.t;t.t+=e;let r=f2(t.t/t.long,0,1),i=t.felt&&!_2,a=_2?+(r>0):i?m2(r):1-(1-m2(r))**2;if(t.felt&&n<-t.lead&&t.t>=-t.lead&&f6(t.line,0,!0),t.same&&t.t<t.long){let e=f2((t.t+t.wait)*.8,0,1)*(t.t>0?.6:1);for(let n of t.same)for(let t of n){let n=_b[t];if(n&&!a3.held){let t=a8(gb[n.n],n.x,n.y);a3.warm(t[0],t[1],e)}}}n<0&&t.t>=0&&i&&(a3.hold(g8()),n4.snap(c8,t.long)),t.from.forEach(([e,n,r],i)=>{let o=gb[i];o.x=p2(e,t.to[3*i],a),o.y=p2(n,t.to[3*i+1],a),o.a=r+(t.to[3*i+2]-r)*a}),a3.held?a3.slide(g8(),gb.length*(1.12*r-.06),Math.max(1.5,gb.length*.022),p2(1,.16,f2(r*5,0,1)*f2((1-r)*6,0,1))):t.t>=0&&o8(),r>=1&&(i&&(o8(),a3.land(),l3.shiver()),t.felt&&f6(t.then,0,_2),t8=null)}var ex=[d3.x,d3.y,d3.a,null],tx=e=>{let t=gb[Math.min(e[1],gb.length-1)],n=a8(t,e[2],e[3]);return[n[0],n[1],t.a+e[4]+d3.a]};function nx(){$===`furnish`&&(!dS&&!window.manual?document.body.classList.contains(`dusk`)||(Z(`night`).className=`on`,document.body.classList.add(`dusk`),n4.start()):(document.body.classList.remove(`dusk`),n4.start(),n4.click(),o5(-1),$=`dark`,document.body.className=`dark`,c6=``,Z(`line`).style.opacity=0,ab=sb=0,cb=1,ob=.1,s3=o3,ub=rb=!1,l8=null,hb=new Set,gb=[],_b=[],e8=[],ib=[],t8=null,n8=[d3.x,d3.y,d3.a],r8=new Set,d8=1e9,p4.still(0),a3.clear(!0),a3.settle(.03,0,_2),_6=[],sx={},h6.clear(),g6.clear(),nb.postMessage({start:{room:{...Q,things:Q.things.map(e=>({...e}))},seed:+(d2.get(`seed`)??0)||1+Math.floor(Math.random()*99999)}}),u3(l3.group,d3.x,d3.y,d3.a),lb=!0,mb(),f6(`It cannot see. It only knows what it touches.`,0,!0),s6=i4?1.1:.65,i4&&f6(d6),Z(`note`).open=!1,a6(`tray`,`note`,`keys`,`other`),Z(`go`).textContent=`Turn on the light`,Z(`go`).className=``))}var rx=e=>{for(;e&&!i3.includes(e);)e=e.parent;return i3.indexOf(e)};function ix(e,t){let n=ly(_6,t=>_b[t]?e[_b[t].of].id:void 0,Q.things.map(e=>e.kind),e=>t.things[e].met);return Q.things.some(e=>e.kind===`rug`)&&n.rest.length<2&&n.rest.push(`Nothing told it about your rug.`),{...n,last:sy(Q.things.map(e=>e.kind),g3?g3.userData.kind:null)}}function ax(){g6.clear(),_6.forEach((e,t)=>{let n;if(e.kind)n=nv(e.kind),h0(n,eb(e));else{let t=e.ids.map(e=>_b[e]).filter(Boolean).map(e=>a8(gb[e.n],e.x,e.y));if(t.length<3)return;let r=t.reduce((e,t)=>e+t[0],0)/t.length,i=t.reduce((e,t)=>e+t[1],0)/t.length,a=0,o=0,s=0;for(let[e,n]of t)a+=(e-r)**2,o+=(n-i)**2,s+=(e-r)*(n-i);let c=0,l=0;for(let t of e.ids){let e=_b[t];if(e?.kind===1){let t=4*(gb[e.n].a+d3.a+Math.atan2(e.ny,e.nx));c+=Math.cos(t),l+=Math.sin(t)}}let u=Math.hypot(c,l)>2?Math.atan2(l,c)/4:.5*Math.atan2(2*s,a-o),d=Math.cos(u),f=Math.sin(u),p=t.map(([e,t])=>d*(e-r)+f*(t-i)),m=t.map(([e,t])=>-f*(e-r)+d*(t-i)),h=[Math.min(...p),Math.min(...m)],g=[Math.max(...p),Math.max(...m)],_=(h[0]+g[0])/2,v=(h[1]+g[1])/2;n=rv(g[0]-h[0],g[1]-h[1]),h0(n,{x:r+d*_-f*v,y:i+f*_+d*v,a:u})}n.userData.of=e,n.userData.wait=s4.rest+g6.children.length*s4.each,n.userData.size=n.scale.x,n.visible=!1,g6.add(n)})}var ox=null,sx={},cx=()=>_b.map(e=>({n:e.n,lx:e.x,ly:e.y,of:e.of})),lx=e=>hh(Q,am(Q),cx(),e?e=>({x:gb[e].raw[0],y:gb[e].raw[1],a:gb[e].raw[2]}):e=>gb[e],!0,e?void 0:hb);function ux(){let e=sx={};for(let e of new Set(_6.map(e=>e.kind).filter(Boolean)))lS.push(()=>nv(e));lS.push(()=>{ub&&e===sx&&(e.r=lx(!1))},()=>{ub&&e===sx&&(e.raw=lx(!0))})}function dx(){if($!==`dark`||!_b.length)return;n4.click(),$=`light`,sb=0,t8&&(t8.t=99,h8(0)),p4.go(0,_2?0:1.5),d8=1e9,Z(`night`).className=``,a7=null,o7=[0,0],_2&&(r7=i7=0),n4.drive(0),nb.terminate(),nb=tb();let e=am(Q),t=ub&&sx.r||lx(!1),n=ub&&sx.raw||lx(!0);sx={},ox={r:t,raw:n};let r=(e,t)=>`${e} ${t}${+e==1?``:`s`}`,i=e=>e*100<.95?r(Math.max(1,Math.round(e*1e3)),`millimetre`):r((e*100).toFixed(+(e<.0995)).replace(/\.0$/,``),`centimetre`);ax();let a=ox.verdict=ix(e,t),o=s4.rest+g6.children.length*s4.each+s4.after,s=o+ey(a.first);fx=[0,o,s,s+s4.last],px=0,document.body.className=`light`,document.body.dataset.stage=0,delete document.body.dataset.acts,f6(`This is the room it believes in.`,0,!0),Z(`last`).textContent=a.last,Z(`more`).textContent=[...a.rest,t.coverage>.6?`On average its map is wrong by ${i(t.own)}.`:`It had not felt much of the room yet.`].join(` `),Z(`last`).hidden=Z(`more`).hidden=Z(`keep`).hidden=Z(`note`).hidden=!1,a6(`fast`,`pace`),Z(`go`).textContent=`Furnish it again`,Z(`go`).className=`main`}var fx=[],px=3;function mx(e){for(;px<3&&(e||sb>fx[px+1]);)px++,document.body.dataset.stage=px,px===1&&f6(ox.verdict.first,1e9,!0),px===3&&document.activeElement===document.body&&setTimeout(()=>Z(`go`).focus({preventScroll:!0}),60);e&&(sb=Math.max(sb,fx[1])),(sb>s4.rest||px>0)&&(document.body.dataset.acts=1)}function hx(){$=`furnish`,document.body.className=``,sb=0,e3.visible=!1,h6.clear(),a6(`last`,`more`,`keep`,`its`,`yours`),Z(`tray`).hidden=Z(`note`).hidden=Z(`keys`).hidden=Z(`other`).hidden=!1,Z(`go`).textContent=`Turn off the light`,Z(`go`).className=`main`,u3(c3.group,d3.x,d3.y,d3.a),ex=[d3.x,d3.y,d3.a,null],f6(`Change the room, then turn off the light.`,1e9,!0)}Z(`go`).onclick=()=>({furnish:nx,dark:dx,light:()=>document.body.dataset.acts?hx():mx(!0)})[$](),Z(`fast`).onclick=()=>{lb=!lb,mb()},Z(`mute`).onclick=()=>{let e=n4.playing;n4.start(),n4.mute(e)};var gx=-1,_x=null,e5=new N,t5=new ie(new B(0,1,0),0),n5=new B,r5=new ar,i5=e=>{r5.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),e5.setFromCamera(r5,f4)},a5=()=>(e5.ray.intersectPlane(t5,n5),[n5.x+h2/2-_4.position.x,g2/2-n5.z+_4.position.z]);function o5(e){gx=e,Z(`held`).hidden=e<0}function s5(e,t,n,r=e.a){let i={x:e.x,y:e.y,a:e.a};for(let[i,a]of[[t,n],[t,e.y],[e.x,n]])for(let t of[0,.02,-.02,.05,-.05])for(let n of[0,.02,-.02,.05,-.05])if(Object.assign(e,{x:i+t,y:a+n,a:r}),dm(Q,e))return!0;return Object.assign(e,i),!1}function c5(){Z(`keys`).replaceChildren(...Q.things.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=`${rm[e.kind].name}: arrow keys move it, R turns it, Delete takes it away`,n.onfocus=()=>$===`furnish`&&o5(t),n.onkeydown=n=>{let r={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[n.key];$===`furnish`&&(r?(n.preventDefault(),s5(e,e.x+r[0],e.y+r[1]),h0(i3[t],e)):n.key===`r`||n.key===`R`?l5():n.key===`Delete`&&(u5(),(Z(`keys`).children[Math.min(t,Q.things.length-1)]??Z(`tray`).firstElementChild).focus()))},n}));for(let e of Z(`tray`).children)e.disabled=Q.things.length>=t4||e.dataset.kind===`rug`&&Q.things.some(e=>e.kind===`rug`)}function l5(){let e=Q.things[gx];if(e)for(let t=1;t<8;t++){let n=e4(Math.round((e.a+t*Math.PI/4)/(Math.PI/4))*Math.PI/4);for(let t=0;t<.6;t+=.06)for(let r=0;r<(t?12:1);r++){let i={...e,a:n,x:e.x+t*Math.cos(r*Math.PI/6),y:e.y+t*Math.sin(r*Math.PI/6)};if(dm(Q,i,Q.things.filter(t=>t!==e))){Object.assign(e,i),h0(i3[gx],e),n4.set();return}}}}function u5(){gx<0||(t3.remove(i3[gx]),i3.splice(gx,1),Q.things.splice(gx,1),o5(-1),c5(),_3(),n4.set())}function d5(e,t=m0(e.kind)){Q.things.push(e),h0(t,e),t3.add(t),i3.push(t),o5(i3.length-1),c5(),g3||_3(),n4.start(),n4.set()}var f5=null,p5=0;function m5(e,t,n){let r=[[n,0],[h2-t,Math.PI/2],[g2-n,Math.PI],[t,-Math.PI/2]].sort((e,t)=>e[0]-t[0]),i=[`sofa`,`shelf`,`chest`].includes(e)?r[0][1]:0;for(let r=0;r<.7;r+=.05)for(let a=0;a<(r?20:1);a++){let o={kind:e,a:i,x:+(t+r*Math.cos(a*Math.PI/10)).toFixed(2),y:+(n+r*Math.sin(a*Math.PI/10)).toFixed(2)};if(dm(Q,o))return o}return null}function h5(e){let t=f5;if(!t||t.id!==e.pointerId)return;let n=e.clientX-t.x,r=e.clientY-t.y,i=e.pointerType!==`mouse`;if(!t.o){if(Math.hypot(n,r)<8||i&&-r<Math.abs(n))return;t.o=m0(t.kind),o5(-1),t3.add(t.o),n4.start()}i5({clientX:e.clientX,clientY:e.clientY-(i?34:0)});let[a,o]=a5();t.spot=m5(t.kind,a,o),h0(t.o,t.spot??{x:a,y:o,a:0}),t.o.position.y=t.spot?0:.3}function g5(e){let t=f5;f5=null,t?.o&&(p5=performance.now(),t3.remove(t.o),t.o.position.y=0,e&&t.spot?d5(t.spot,t.o):e&&Q.things.length&&f6(`There is no space for it there.`,2,!0))}function _5(e){let t=null,n=9;for(let r=.1;r<h2;r+=.1)for(let i=.1;i<g2;i+=.1)for(let a of[0,Math.PI/2]){let o={kind:e,x:r,y:i,a},s=Math.hypot(r-h2/2,i-g2/2);s<n&&dm(Q,o)&&(n=s,t=o)}t?d5(t):f6(`There is no space left for that.`,2,!0)}var e7=0,t7=()=>{let e=e7++;return e<_m.length?{room:_m[e].room(),line:_m[e].line}:{room:eh(1+Math.floor(Math.random()*9999)),line:`Somebody else lives here. Turn off the light.`}};function n7({room:e,line:t}){o5(-1);for(let e of i3.splice(0))t3.remove(e);Q.things.length=0,g3=null,h3.group.removeFromParent(),t0(`room`)||e.w===h2&&e.d===g2||(r3.traverse(e=>{e.geometry?.dispose()}),r3.clear(),r3.add(pv(e))),Object.assign(Q,{w:e.w,d:e.d,notch:e.notch}),h2=Q.w,g2=Q.d,t3.position.set(-h2/2,0,g2/2),n3.position.copy(t3.position),e6.position.x=h2/2+.3,m7.splice(0,16,...p7());for(let t of e.things){let e=m0(t.kind);h0(e,t),t3.add(e),Q.things.push(t),i3.push(e)}_3(),c5(),sb=0,n4.start(),n4.set(),f6(t,1e9,!0)}Z(`other`).onclick=()=>n7(t7()),Z(`turn`).onclick=l5,Z(`away`).onclick=u5;for(let e of Z(`tray`).children){let t=e.dataset.kind;e.onclick=()=>{performance.now()-p5>350&&_5(t)},e.onpointerdown=n=>{e.disabled||n.button||(f5={kind:t,id:n.pointerId,x:n.clientX,y:n.clientY},n.pointerType===`mouse`&&e.setPointerCapture(n.pointerId))},e.onpointermove=h5,e.onpointerup=()=>g5(!0),e.onpointercancel=()=>g5(!1),e.ondragstart=()=>!1}c5(),Z(`later`).hidden=Z(`slow`).hidden=_2,Z(`credit`).hidden=pp.shell!==`Meshy`;var r7=0,i7=0,a7=null,o7=[0,0],s7=0,c7=(e,t)=>{let n=$===`light`?.35:1;r7=f2(e,-.9*n,.9*n),i7=f2(t,-.35*n,.45*n)};function l7(e){let t=Math.min(1,e*9);if(o7[0]||o7[1])s7=rS,c7(r7+o7[0]*t,i7+o7[1]*t),o7=o7.map(e=>Math.abs(e)<.002?0:e*(1-t));else if($===`light`&&!a7&&rS-s7>.9){let t=Math.min(1,e*2.6);r7-=r7*t,i7-=i7*t}}c4.domElement.onpointerdown=e=>{if(n4.start(),i5(e),c4.domElement.setPointerCapture(e.pointerId),$===`furnish`){let e=e5.intersectObjects(i3,!0)[0],t=e?rx(e.object):-1;if(o5(t),t>=0){let[e,n]=a5(),r=Q.things[t];_x={i:t,dx:r.x-e,dy:r.y-n};return}}a7={x:e.clientX,y:e.clientY,a:r7,b:i7,still:!0}},c4.domElement.onpointermove=e=>{if(i5(e),_x){let[e,t]=a5(),n=Q.things[_x.i];s5(n,f2(e+_x.dx,0,h2),f2(t+_x.dy,0,g2)),h0(i3[_x.i],n)}else a7?(Math.hypot(e.clientX-a7.x,e.clientY-a7.y)>6&&(a7.still=!1),c7(a7.a+(a7.x-e.clientX)*.004,a7.b+(e.clientY-a7.y)*.003)):$===`furnish`&&(c4.domElement.style.cursor=e5.intersectObjects(i3,!0).length?`grab`:``)},c4.domElement.onpointerup=c4.domElement.onpointercancel=e=>{_x&&n4.set(),e.type===`pointerup`&&a7?.still&&$===`light`&&px<3&&sb>.6&&mx(!0),_x=a7=null},addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;e.key===`f`&&$===`dark`&&Z(`fast`).click(),e.key===`m`&&Z(`mute`).click();let t={ArrowLeft:[-.22,0],ArrowRight:[.22,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[e.key];t&&!e.defaultPrevented&&!Z(`note`).contains(e.target)&&(e.preventDefault(),o7=[f2(o7[0]+t[0],-.6,.6),f2(o7[1]+t[1],-.4,.4)]),e.target===document.body&&((e.key===` `||e.key===`Enter`)&&(e.preventDefault(),$===`light`&&px<3?mx(!0):Z(`go`).click()),gx>=0&&$===`furnish`&&((e.key===`r`||e.key===`R`)&&l5(),e.key===`Delete`&&u5()))}),Z(`keep`).onclick=()=>{px<3&&(mx(!0),aS(0));let e=Object.assign(document.createElement(`canvas`),{width:1920,height:1200}),t=e.getContext(`2d`);c4.setPixelRatio(1),c4.setSize(1920,1010,!1),f4.aspect=1920/1010,r9(1920,1010,40,30,1),p4.set(0,1920,1010,0),c4.render(l4,f4),t.drawImage(c4.domElement,0,0);let[n,r,i]=t.getImageData(4,4,1,1).data;t.fillStyle=`rgb(${n} ${r} ${i})`,t.fillRect(0,0,1920,1200),t.drawImage(c4.domElement,60,60,1800,947),t.fillStyle=`#ffd9b8`,t.textAlign=`center`,t.font=`italic 26px "Palatino Linotype", Palatino, Georgia, serif`;for(let e of g6.children){if(!e.userData.of.kind)continue;let n=e.userData.high;n?u7.set(n[0]+e3.position.x,n[1],n[2]+e3.position.z).project(f4):n3.localToWorld(u7.set(e.position.x,.4,e.position.z)).project(f4);let r=hy(e.userData.of),i=t.measureText(r).width+24,a=60+(u7.x+1)*900,o=60+(1-u7.y)*473.5;t.fillStyle=`rgb(11 12 15 / 0.74)`,t.beginPath(),t.roundRect(a-i/2,o-27,i,38,9),t.fill(),t.fillStyle=`#ece3cf`,t.fillText(r,a,o)}t.fillStyle=`#ece3cf`,t.textAlign=`center`,t.font=`46px "Palatino Linotype", Palatino, Georgia, serif`,t.fillText(ox.verdict.last,960,1080,1800),t.font=`24px "Palatino Linotype", Palatino, Georgia, serif`,t.fillStyle=`#a9a398`,t.fillText(`${ox.verdict.first} Feel. Left: what a machine that cannot see made of the room, by touch. Right: the room.`,960,1140,1800),o9(),e.toBlob(e=>{let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`its-room-and-yours.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)})};var u7=new B,d7={az:-.42,el:.92,dist:9,wide:0},f7=Array.from({length:16},(e,t)=>[Math.cos(t*Math.PI/8),Math.sin(t*Math.PI/8)]),p7=()=>f7.map(([e,t])=>Math.abs(e)*h2/2+Math.abs(t)*g2/2),m7=p7(),h7=[...m7],g7=m7,_7=0;function e9(e){if($!==`dark`||_2)g7=m7;else if((_7-=e)<0){_7=.3,g7=[...m7];let e=(e,t)=>{for(let n=0;n<16;n++)g7[n]=Math.max(g7[n],e*f7[n][0]+t*f7[n][1]+.1)};for(let t of _b){let[n,r]=a8(gb[t.n],t.x,t.y);e(n-h2/2,g2/2-r)}}if(_2&&$===`dark`){g7=[...m7];for(let e of gb){let[t,n]=a8(e,0,0);for(let e=0;e<16;e++)g7[e]=Math.max(g7[e],(t-h2/2)*f7[e][0]+(g2/2-n)*f7[e][1]+.3)}}for(let t=0;t<16;t++)h7[t]+=(g7[t]-h7[t])*Math.min(1,e*1.6)}var t9=(e,t)=>f7.map(([n,r],i)=>{let[a,o]=f7[(i+1)%16],s=h7[i]+.16+Math.abs(n)*e+Math.abs(r)*t,c=h7[(i+1)%16]+.16+Math.abs(a)*e+Math.abs(o)*t,l=n*o-r*a;return[(s*o-c*r)/l,(c*n-s*a)/l]}),n9=0;function r9(e,t,n,r,i,a=0){let o=p4.over*(1-i),s=e>t,c=s?(h2/2+.42)*i:0,l=s?0:(g2/2+.74)*i,u=p2(p2(s?d7.az:-1.12,s?-.24:-1.36,o),s?0:-.12,i)+r7,d=f2(p2(p2(d7.el,s?.78:.88,o),.98,i)+i7,.45,1.5);return e3.position.set(-c,0,-l),_4.position.set(c,0,l),p4.whole(e,t,n,r,t9(c,l),u,d,.88*(1-a),p2(s?p2(18,e*.035,i):18,e*.05,a),p2(.3,.38,a)),s}var i9=200,a9=function(e){let t=1,n=0,r=1/60,i=null,a=4;return{get now(){return t},frame(o){o>.4||(r+=(o-r)*Math.min(1,o*2.5),(a-=o)>0||(i?(r>i.mean*.92&&(t=i.fine,a=30,e(t)),i=null,n=0):(n=o>1/48?n+o:Math.max(0,n-o*2))>1.2&&t>.56&&(i={mean:r,fine:t},t*=.86,n=0,a=1.6,e(t))))}}}(()=>o9()),o9=()=>{c4.setPixelRatio(Math.min(devicePixelRatio,2)*a9.now),c4.setSize(innerWidth,innerHeight,!1)};addEventListener(`resize`,o9),o9(),addEventListener(`pointerdown`,e=>{Z(`note`).contains(e.target)||(Z(`note`).open=!1)}),addEventListener(`keydown`,e=>{e.key===`Escape`&&Z(`note`).open&&(Z(`note`).open=!1,Z(`note`).firstElementChild.focus())});var s9=(e,t,n)=>{u7.set(t.position.x,0,t.position.z+(n?-g2/2-.2:-g2/2-.1)),u7.y=n?1.12:1,u7.project(f4),e.style.left=`${(u7.x+1)/2*innerWidth}px`,e.style.top=`${(1-u7.y)/2*innerHeight-26}px`},c9=(e,t,n)=>(u7.set(e,t,n).project(f4),u7.z>1?null:[(u7.x+1)/2*innerWidth,(1-u7.y)/2*innerHeight]),l9=(e,t,n)=>(n3.localToWorld(u7.set(e,t,-n)).project(f4),u7.z>1||u7.z<-1?null:[(u7.x+1)/2*innerWidth,(1-u7.y)/2*innerHeight]),u9=()=>Z(`line`).getBoundingClientRect().bottom,d9=new Map,f9=e=>{let t=d9.get(e.id);return t?l9(t.x,.17,t.y):null},p9=e=>d9.get(e.id)&&{pins:d9.get(e.id).pins,others:[...d9].flatMap(([t,n])=>t===e.id||!n.named?[]:n.pins),to:d9.get(e.id).to};function m9(){d9.clear();for(let e of _6){let t=e.ids.map(e=>_b[e]).filter(Boolean).map(e=>a8(gb[e.n],e.x,e.y));if(!t.length)continue;let n=eb(e),r=Math.max(1,Math.ceil(t.length/22));d9.set(e.id,{x:t.reduce((e,t)=>e+t[0],0)/t.length,y:t.reduce((e,t)=>e+t[1],0)/t.length,pins:t.filter((e,t)=>t%r===0).flatMap(([e,t])=>[l9(e,.02,t),l9(e,.34,t)]).filter(Boolean),to:n&&l9(n.x,.1,n.y),named:!!e.kind})}}function h9(){let e=l3.group.position,t=l9(e.x,.08,-e.z);if(!t)return null;let n=new B().setFromMatrixColumn(f4.matrixWorld,0),r=r=>{let i=l9(e.x+n.x*r,.08+n.y*r,-e.z-n.z*r);return i?Math.hypot(i[0]-t[0],i[1]-t[1]):200};return[...t,r(.15)+8,r(.44)+14]}function g9(){m9(),m6.begin(innerWidth,innerHeight);let e=p4.near>.3,t=l3.group.position,n=e?1:2;if(e){let e=l9(t.x,0,-t.z);e&&m6.rect(0,e[1]-20,innerWidth,innerHeight,.14)}for(let r=0;r<_b.length;r+=n){let n=_b[r],i=a8(gb[n.n],n.x,n.y);if(e&&Math.hypot(i[0]-t.x,i[1]+t.z)>2.2)continue;let a=l9(i[0],0,i[1]),o=l9(i[0],.35,i[1]);a&&o&&m6.line(...a,...o)}let r=l9(t.x,.05,-t.z),i=l3.group.rotation.y;if(r){let[,,n]=h9()??[0,0,0];m6.rect(r[0]-n,r[1]-n*.9,r[0]+n,r[1]+n*.6,.8);for(let n=0;n<u8.length;n+=2){let a=Math.abs(u8[n+1]),o=(e,r)=>l9(t.x+e*a*Math.cos(u8[n]+i),r,-t.z+e*a*Math.sin(u8[n]+i)),s=o(.6,.115),c=o(1,.06);c&&s&&(m6.line(...r,...s,e?1.2:.4),m6.line(...s,...c,e?1.2:.4))}}}function _9(){e3.updateWorldMatrix(!0,!0),m6.begin(innerWidth,innerHeight);for(let e of[`its`,`yours`])if(!Z(e).hidden){let t=Z(e).getBoundingClientRect();m6.rect(t.left,t.top,t.right,t.bottom,2)}for(let e of g6.children){let t=e.userData,n=t.high??=(()=>{e.updateMatrixWorld(!0);let n=e.visible,r=e.scale.clone();e.visible=!0,e.scale.setScalar(t.size),e.updateMatrixWorld(!0);let i=new st().setFromObject(e);return e.visible=n,e.scale.copy(r),[(i.min.x+i.max.x)/2-e3.position.x,i.max.y*.55,(i.min.z+i.max.z)/2-e3.position.z]})();t.seen=c9(n[0]+e3.position.x,n[1],n[2]+e3.position.z),t.seen&&t.seen.push([4,16,30])}}var eS=()=>{let e=(rS+1.9)%2.5;return _2||$!==`furnish`||e>1.2?0:.62*Math.sin(e/1.2*2*Math.PI)*Math.sin(e/1.2*Math.PI)},tS={lamp:1,rake:.5,env:.3},nS=performance.now(),rS=0,iS=0;function aS(e){{let e=n4.playing?`Sound off`:`Sound on`;Z(`mute`).textContent!==e&&(Z(`mute`).textContent=e)}rS+=e,sb+=e,p6(e),l7(e),$===`dark`&&(!rb&&sb>=.12&&(rb=e3.visible=!0,tS.lamp=0,tS.rake=1.4,_2||p4.still(1),Z(`night`).className=``),h8(e),ub&&!i4&&!a7&&(db-=e)<0&&dx()),$===`light`&&mx(!1),e3.visible&&a3.settle(e,rS,_2);let t=$!==`dark`,n=$===`light`?_2?1:m2((sb-s4.part[0])/s4.part[1]):0,r={lamp:+!!t,rake:$===`dark`?p2(3.6,2.2,p4.near):$===`light`?p2(.5,1.3,n):.5,env:t?.3:.07};for(let n in tS)tS[n]+=(r[n]-tS[n])*Math.min(1,e*(n===`lamp`&&t?5:n===`lamp`?14:2.5));g4.intensity=tS.lamp*21,m4.intensity=tS.rake*(1+.3*s3),m4.color.set(t?0xa9c2ff:0xdfe8ff),h4.intensity=tS.lamp*.5,l4.environmentIntensity=tS.env+.1*s3,l4.background.copy(u4).lerp(d4,f2(tS.lamp,0,1)*(1-.8*n)),s3+=((t?0:o3)-s3)*Math.min(1,e*2.5),a3.tone(s3),a3.dim($===`light`?p2(.5,.42,n):1),_4.visible=$!==`dark`||!rb,e6.visible=$===`light`,g4.visible=t||tS.lamp>.03;for(let e of t6)e.visible=!g4.visible;if(_4.visible){let t=0;if(g3){g3.updateMatrixWorld();let e=h3.group.getWorldPosition(u7),n=c3.group.getWorldPosition(new B);t=Math.atan2(n.x-e.x,n.z-e.z)-g3.rotation.y-h3.group.rotation.y}h3.pose(_2?0:e,$===`light`&&sb>1.4&&sb<9,t)}let i=ex;if($!==`dark`){u3(c3.group,i[0],i[1],i[2]);let t=ah.flatMap((e,t)=>[dh.angle(t,rS*.5)-Math.sign(e)*eS(),-ih]);$===`furnish`?c3.pose(t.map((e,n)=>n%2?-Math.min(ih,Math.sin(t[n-1]+d3.a)<-.05?.25/-Math.sin(t[n-1]+d3.a):ih):e),e):c3.pose(i[3]??t,e)}l3.group.visible=$!==`light`||n>.02,a3.group.children[1].visible=$!==`light`||n>.02;let a=$===`light`&&px<2&&!_2?(innerHeight<480?76:104)+Z(`line`).offsetHeight:Z(`foot`).offsetHeight-(innerHeight<480?0:26);i9+=(a-i9)*($===`dark`?rb?sb<.3?1:Math.min(1,e*5):0:$===`furnish`&&sb<.1?1:Math.min(1,e*1.9)),n9=$===`dark`?+!!rb:$===`furnish`?0:n9*(1-Math.min(1,e*1.9)),e9(e);let o=r9(innerWidth,innerHeight,innerHeight<480?p2(52,104,n):p2(56,118,n),i9,n,n9);if($===`dark`&&n8){let t=n8[0]-h2/2,n=g2/2-n8[1];p4.behind(e,t,n,n8[2],ub?0:+!r8.has(`round`),(e,t)=>a3.height(e+h2/2,g2/2-t),innerWidth,innerHeight,56,i9,r7,i7),a3.clearWay(l3.group.position.x+n3.position.x+e3.position.x,l3.group.position.z+n3.position.z+e3.position.z,f4.position,p4.near)}else a3.clearWay(0,0,null,0);p4.set(e,innerWidth,innerHeight,+($===`dark`&&ab>d8&&!_2));let s=p4.near;l4.fog.color.copy(l4.background),l4.fog.near=p2(90,1,s**.3),l4.fog.far=p2(180,4.2,s**.3);let c=$===`dark`,l=!c&&$===`light`?new Map(g6.children.map(e=>[e.userData.of.id,e])):null;h6.show(e,{pins:p9,at:c?f9:e=>{let t=l?.get(e.id);return t?.visible?t.userData.seen??null:null},me:c&&!ub&&n8?h9():null,quiet:s6>0||ob>.05||ub,names:c?.8*f2(1-4*p4.near,0,1):px===2||px===3&&innerHeight<480?0:1,top:c?72:60,low:i9,home:c?u9:null,size:c?`map`:`end`,survey:c?g9:_9})&&n4.think();{let e=$!==`dark`,t=iS++%($===`light`&&px<1?3:8);g4.shadow.autoUpdate=m4.shadow.autoUpdate=!e,e&&((_x||f5?.o||sb<.3||t===0)&&(g4.shadow.needsUpdate=!0),sb<.3||t===1)&&(m4.shadow.needsUpdate=!0)}for(let t of t6)t.intensity*=Math.exp(-e*5);if($===`light`)for(let e of g6.children){let t=_2?1:f2((sb-e.userData.wait)/.55,0,1);t>0&&!e.visible&&(e.visible=!0,n4.rise(g6.children.indexOf(e)),h6.name(e.userData.of)),e.scale.set(e.userData.size,Math.max(.001,e.userData.size*(1-(1-t)**3*Math.cos(t*5))),e.userData.size)}if($===`light`){let e=n>.96;Z(`its`).hidden=Z(`yours`).hidden=!e||px===2,e&&(s9(Z(`its`),e3,o),s9(Z(`yours`),_4,o))}if(gx>=0&&$===`furnish`){let e=Q.things[gx];u7.set(e.x-h2/2,.75,g2/2-e.y).project(f4),Z(`held`).style.left=`${f2((u7.x+1)/2*innerWidth,90,innerWidth-90)}px`,Z(`held`).style.top=`${Math.max(110,(1-u7.y)/2*innerHeight)}px`}}var oS=e=>{let t=[];return e.traverse(e=>{(e.isMesh||e.isPoints)&&t.push(e)}),t};function sS(e,t,n){let r=[e3,_4,g4,...t6,...n].map(e=>[e,e.visible]),i=(e,t)=>{for(let n of e)n.visible=t},a=t[0];for(;a&&a!==e3;)a=a.parent;i(n,!1),i(t,!0),i([e3],!!a),i([_4,g4],e),i(t6,!e),g4.shadow.needsUpdate=m4.shadow.needsUpdate=!0,c4.render(l4,f4);for(let[e,t]of r)e.visible=t;g4.shadow.needsUpdate=m4.shadow.needsUpdate=!0}function cS(e,t){let n=[e3,_4,g4,...t6].map(e=>[e,e.visible]),r=t.map(e=>[e,e.parent]);for(let e of t)e.removeFromParent();e3.visible=t[0]!==e3,_4.visible=g4.visible=e;for(let t of t6)t.visible=!e;let i=c4.compileAsync(l4,f4).catch(()=>{});for(let[e,t]of r)t.add(e);for(let[e,t]of n)e.visible=t;return i}var lS=[],uS=e=>new Promise(t=>{lS.push(()=>{e(),t()})}),dS=!1,fS=()=>{let e=performance.now(),t=(e-nS)/1e3,n=Math.min(.05,t);nS=e,window.manual||aS(n),lS.length&&lS.shift()(),c4.render(l4,f4),window.manual||a9.frame(t)};{await Promise.race([Promise.allSettled([g1&&h1(`shell`),e0&&h1(`cat`)]),new Promise(e=>setTimeout(e,1500))]),await r4(),aS(0);{let e=cS(!0,[e3]);await r4();try{n4.prepare()}catch{}await e}let e=oS(t3);for(let t=0;t<e.length;t+=6)sS(!0,e.slice(t,t+6),e),await r4()}window.feel={get still(){let[e,t]=p4.size,n=(innerWidth-e)/2,r=innerHeight<480?52:56,i=r+(innerHeight-r-i9-t)/2,a=c9(d3.x-h2/2,.06,g2/2-d3.y);return{box:[n,i,e,t],robot:[(a[0]-n)/e*100,(a[1]-i)/t*100]}},get names(){return[...h6.list.values()].filter(e=>e.see>.3&&e.text).map(e=>{let t=e.el.getBoundingClientRect(),n=e=>e.ids.map(e=>_b[e]).filter(Boolean).map(e=>a8(gb[e.n],e.x,e.y)).flatMap(([e,t])=>[.02,.18,.34].map(n=>l9(e,n,t))).filter(Boolean),r=e=>Math.min(...n(e).map(([e,n])=>Math.hypot(Math.max(0,t.left+8-e,e-t.right+8),Math.max(0,t.top-n,n-t.bottom))));return{text:e.text,box:[t.left,t.top,t.right,t.bottom].map(Math.round),own:Math.round(r(e.o)),other:Math.round(Math.min(1e4,..._6.filter(t=>t.id!==e.o.id&&t.kind).map(r))),tied:!!e.tied}})},get margin(){let e=[1e9,1e9,1e9,1e9];for(let t of _b){let[n,r]=a8(gb[t.n],t.x,t.y);for(let t of[0,.35]){let i=l9(n,t,r);i&&[i[0],i[1],innerWidth-i[0],innerHeight-i[1]].forEach((t,n)=>{e[n]=Math.min(e[n],t)})}}return e.map(Math.round)},get warm(){return dS},get since(){return sb},get near(){return p4.near},tone(e){o3=s3=e,a3.tone(e)},count(e){let t=am(Q);return _b.filter(n=>Q.things[t[n.of]?.id]?.kind===e).length},get ready(){return $!==`dark`||ub||!!l8||ib.some(e=>e.done)||(ib.at(-1)?.t??0)>ab+1},room:Q,pins:a3,renderer:c4,scene:l4,camera:f4,lamp:g4,rake:m4,parts:{belief:e3,real:_4,self:l3,truth:c3,believes:g6,get at(){return ex}},at:e=>{let t=Q.things[e];return u7.set(t.x-h2/2,.3,g2/2-t.y).project(f4),[(u7.x+1)/2*innerWidth,(1-u7.y)/2*innerHeight]},step:e=>{for(let t=0;t<e*30;t++)aS(1/30)},tick:aS,get state(){return{phase:$,play:ab,done:ub,held:a3.held,turn:t8?.felt?t8.t:null,whisper:h6.text,touches:_b.length,nodes:gb.length,inbox:ib.length,line:Z(`line`).textContent,result:ox,...a3.stats()}}},nS=performance.now(),rS=sb=0,aS(0),c4.setAnimationLoop(fS),fS(),performance.mark(`live`),requestAnimationFrame(()=>{Z(`first`)?.classList.add(`gone`),setTimeout(()=>Z(`first`)?.remove(),600)}),async function(){await cS(!1,[_4]);let e=[...oS(e3),...oS(t3)];for(let t of oS(e3))await uS(()=>sS(!1,[t],e));if(dS=!0,document.body.classList.contains(`dusk`)&&nx(),i4)return;for(;$===`dark`&&p4.near>.1;)await new Promise(e=>setTimeout(e,300));let t=nv(`table`);t.visible=!1,n3.add(t),await cS(!0,[t3]);let n=[...oS(e3),...oS(t3)];for(let e of oS(t))await uS(()=>{t.visible=!0,sS(!0,[e],n),t.visible=!1});for(let e of[...oS(a3.group),...oS(l3.group)])await uS(()=>sS(!0,[e],n));t.removeFromParent()}();for(let e of window.roomIsReady?.()??[])e.click();