# Notes on Low-Dimensional Topology

> **Diagrammatic Notation Legend**: Standalone TikZ, cobordism, and commutative diagrams are rendered as SVG figures. Compact inline tangle symbols appearing inside equations are transcribed with the following uniform MathJax notation:
>
> | Symbol | Meaning | Symbol | Meaning |
> |:--|:--|:--|:--|
> | $\bigcirc$ | Unknotted planar circle | $\circlearrowleft$ | Oriented circle |
> | $\mathsf{X}_{\backslash}$ | Crossing (`\` over `/`) | $\mathsf{X}_{/}$ | Crossing (`/` over `\`) |
> | $\mathsf{X}$ | Planar crossing / swap $P$ | $\mathsf{R}_2$ | $\mathrm{R2}$ double crossing (opposite signs) |
> | $\asymp$ | Horizontal cup–cap smoothing | $\mathord{)(}$ | Vertical smoothing |
> | $\Vert$ | Two vertical identity strands | $\vert$, $\relbar$ | Single vertical / horizontal strand |
> | $(\asymp \sqcup \bigcirc)$ | Cup–cap with a free circle inside | $(\relbar \sqcup \bigcirc)$ | Horizontal strand with a free circle |
> | $\mathrm{curl}_+$, $\mathrm{curl}_-$ | Positive / negative $\mathrm{R1}$ curl | $\mathsf{X}_{/}^2$ | Full twist (square of braiding) |
> | $L_+$, $L_-$, $L_0$ | Oriented skein triple (rightward) | $\mathsf{S}_L$, $\mathsf{S}_R$ | Left / right zig-zag (snake) curve |

## Chapter 1: Introduction and Overview of Quantum Invariants

### 1.1 Knots, Links, and the TQFT Perspective

These notes center on **knots** and **links** in the $3$-sphere $S^3$ (or Euclidean $3$-space $\mathbb{R}^3$), exploring the core algebraic structures in low-dimensional topology from the viewpoints of quantum invariants and categorification. Treating smoothly embedded surfaces between links in four-dimensional space as morphisms naturally leads to the functorial viewpoint of topological quantum field theory:

**Theorem (Overview of the Functoriality of Khovanov Homology)**

Given a **link cobordism**

$$(\mathbb{R}^3, L_1) \xrightarrow{\;(\mathbb{R}^3 \times [0,1],\, \Sigma)\;} (\mathbb{R}^3, L_2),$$

where $\Sigma \subset \mathbb{R}^3 \times [0,1]$ is a smoothly embedded surface with boundary $(-L_1) \sqcup L_2$, there exists an algebraic invariant assigning a bigraded vector space $\operatorname{Kh}(L)$ to every link $L$ and a graded linear map

$$\operatorname{Kh}(L_1) \xrightarrow{\;\operatorname{Kh}(\Sigma)\;} \operatorname{Kh}(L_2)$$

to every embedded cobordism $\Sigma$. This functorial assignment of vector spaces and linear maps to geometric manifolds and cobordisms embodies the central idea of a **Topological Quantum Field Theory** (TQFT).

Quantum invariants in low-dimensional topology intertwine closely with several major areas of modern mathematics and theoretical physics:

- **Representation theory**: representations of Lie algebras and quantum groups;
- **Quantum field theory**: topological field theories exemplified by Chern–Simons gauge theory;
- **Homological algebra and category theory**: chain complexes, monoidal categories, and functorial structures.

### 1.2 Historical Development of Quantum Knot and 3-Manifold Invariants

Several landmark developments form the historical backbone of this course:

1. **The Jones polynomial** (V. F. R. Jones, 1984): constructed a polynomial invariant $J(L)$ (also denoted $V_L(t)$) of links in $S^3$ via the subfactor theory of von Neumann algebras.
2. **Witten's physical interpretation** (E. Witten, 1989): interpreted the Jones polynomial as the expectation value of Wilson loops in a $(2+1)$-dimensional TQFT (Chern–Simons gauge theory), thereby generalizing it to topological invariants of arbitrary closed $3$-manifolds.
3. **Reshetikhin–Turaev invariants** (1990): gave a rigorous mathematical construction of Witten's theory using the representation theory of quantum groups.
4. **The categorification program** (L. Crane – I. Frenkel, 1994): proposed **categorification**—lifting numerical or polynomial invariants to graded vector spaces or homology groups, and algebraic identities to isomorphisms or exact sequences of morphisms—with the aim of lifting $(2+1)$-dimensional TQFTs to $(3+1)$ dimensions (closely linked to Donaldson theory for $4$-manifolds).
5. **Khovanov homology** (M. Khovanov, 1999): constructed a bigraded vector space $\operatorname{Kh}(L)$ for any link $L \subset S^3$ whose graded Euler characteristic (the alternating sum of quantum dimensions across homological degrees) recovers the Jones polynomial:

   $$L \subset S^3 \;\rightsquigarrow\; \operatorname{Kh}(L), \qquad \chi_q(\operatorname{Kh}(L)) = J(L).$$

   Accordingly, $\operatorname{Kh}(L)$ is called a **categorification** of the Jones polynomial $J(L)$.

The subsequent chapters follow this trajectory: Chapter 2 constructs the Jones polynomial via both braid group representations and the Kauffman state sum; Chapter 3 establishes the classification of $(1+1)$-dimensional TQFTs in terms of commutative Frobenius algebras; Chapter 4 builds Khovanov homology from this algebraic foundation and works out concrete examples; and Chapter 5 turns to the representation theory of $\mathfrak{sl}_2$ and the quantum group $U_q(\mathfrak{sl}_2)$ to uncover the representation-theoretic origin of tangle invariants and the Jones polynomial.

## Chapter 2: The Jones Polynomial

### 2.1 Link Diagrams, Reidemeister Moves, and Braid Groups

#### 2.1.1 Historical Background and Reidemeister Moves

Prior to the Jones polynomial, the most classical polynomial knot invariant was the **Alexander polynomial** $\Delta(K)$, introduced by J. W. Alexander in 1923 via classical algebraic topology (specifically, the homology of the universal abelian cover of the knot complement $S^3 \setminus K$). However, the Alexander polynomial is blind to chirality—it cannot distinguish a knot $K$ from its **mirror image** $\overline{K}$, as it always satisfies

$$\Delta(K) = \Delta(\overline{K}).$$

To overcome this limitation, Jones bypassed the classical homology of knot complements and adopted a distinctly algebraic and combinatorial approach:

1. represent links in space by generic planar projections, called **link diagrams**;
2. use Alexander's theorem to express any link diagram as the **closure** of a **braid**;
3. construct braid group representations into von Neumann algebras (specifically their finite-dimensional Temperley–Lieb subalgebras) equipped with a compatible trace, thereby extracting a topological link invariant.

At the level of planar projections, ambient isotopy in three-dimensional space reduces completely to combinatorics: two link diagrams represent the same (unoriented) link if and only if they can be transformed into one another by finitely many planar isotopies and the following three local **Reidemeister moves**:

![](assets/posts/low-dim-topology/fig_001.svg)

#### 2.1.2 Braid Groups and Braid Representations of Links

Every link diagram can be deformed in the plane into the closure of a braid (for instance, the trefoil knot is the closure of the $2$-strand braid $\sigma_1^3$):

![](assets/posts/low-dim-topology/fig_002.svg)

**Definition (Braid group)**

The **$n$-strand braid group** $\mathrm{Br}_n$ (also denoted $B_n$) is the group presented by $n-1$ generators $\sigma_1, \dots, \sigma_{n-1}$ subject to the relations

$$\mathrm{Br}_n = \bigl\langle \sigma_1, \dots, \sigma_{n-1} \;\big|\;
\sigma_i \sigma_{i+1} \sigma_i = \sigma_{i+1} \sigma_i \sigma_{i+1},\;
\sigma_i \sigma_j = \sigma_j \sigma_i \; (|i-j|>1) \bigr\rangle.$$

Geometrically, $\sigma_i$ and its inverse $\sigma_i^{-1}$ represent the two opposite crossings between the $i$-th and $(i+1)$-st strands, with all remaining strands vertical. Topologically, group multiplication stacks two braids vertically: the inverse relation $\sigma_i\sigma_i^{-1} = 1$ encodes $\mathrm{R2}$, the braid relation $\sigma_i\sigma_{i+1}\sigma_i = \sigma_{i+1}\sigma_i\sigma_{i+1}$ encodes $\mathrm{R3}$, and far commutativity $\sigma_i\sigma_j = \sigma_j\sigma_i$ ($|i-j|>1$) expresses that crossings on disjoint strands may slide past each other vertically.

![](assets/posts/low-dim-topology/fig_003.svg)

For any $\sigma \in \mathrm{Br}_n$, connecting its $n$ top endpoints in order to its $n$ bottom endpoints by non-intersecting parallel arcs yields an oriented link $L = \widehat{\sigma}$, called the **closure** of $\sigma$:

![](assets/posts/low-dim-topology/fig_004.svg)

Algebraically, closing a braid plays the role of taking a trace.

**Theorem (Alexander's Theorem)**

Every oriented link $L$ in $S^3$ can be represented as the closure of an $n$-strand braid; that is, there exist a positive integer $n$ and $b \in B_n$ such that $L$ is isotopic to $\widehat{b}$ (denoted by the pair $(b, n)$).

**Example**

The trefoil knot can be represented as $(\sigma_1^3, 2)$, and the Hopf link as $(\sigma_1^2, 2)$.

This immediately raises the converse question: when do two braids $(b, n)$ and $(c, m)$ have isotopic closures?

**Theorem (Markov's Theorem)**

Two braids $(b, n)$ ($b \in B_n$) and $(c, m)$ ($c \in B_m$) represent the same oriented link (up to ambient isotopy) if and only if they are related by a finite sequence of the following two **Markov moves**:

1. **Conjugation** (Markov I): $(b, n) \sim (g^{-1} b g, n)$ for $g \in B_n$ (equivalently, $(b_1 b_2, n) \sim (b_2 b_1, n)$);
2. **Stabilization** (Markov II): $(b, n) \sim (b \sigma_n^{\pm 1}, n+1)$, where $b \in B_n$ is viewed inside $B_{n+1}$ by adding a free $(n+1)$-st strand on the right and then applying $\sigma_n^{\pm 1}$.

![](assets/posts/low-dim-topology/fig_005.svg)

Geometrically, it is immediately clear why both moves preserve the isotopy class of the closure: for Markov I, after closing $b_1 b_2$, the upper sub-braid $b_1$ can be slid around the closure arcs to the bottom, yielding a planar isotopy to $\widehat{b_2 b_1}$; for Markov II, as indicated by the dashed arc on the right, closing the new $(n+1)$-st strand produces a single $\mathrm{R1}$ kink on the $n$-th strand, which untwists directly back to $\widehat{b}$. The depth of Markov's theorem lies in the converse: these two moves generate the entire equivalence relation of braid closure isotopy.

### 2.2 Construction of the Jones Polynomial via von Neumann Algebras

By Alexander's and Markov's theorems, constructing an oriented link invariant reduces completely to an algebraic problem on braid groups: if we find a family of representations and linear trace functionals

$$V_n : B_n \longrightarrow A_n \xrightarrow{\;\operatorname{tr}\;} \mathbb{C}$$

satisfying conjugation and stabilization invariance for all $b, g \in B_n$,

$$V_n(g^{-1} b g) = V_n(b), \qquad V_{n+1}(b \sigma_n^{\pm 1}) = V_n(b),$$

then $V(\widehat{b}) := V_n(b)$ defines a topological invariant of oriented links. We now introduce the tower of algebras and trace maps discovered by Jones.

**Definition (Jones / Temperley–Lieb algebra $A_n$)**

Given a parameter $t \in \mathbb{C} \setminus \{0, -1\}$, define the finite-dimensional associative algebra $A_n$ (which originally arose as a finite-dimensional subalgebra inside Jones's tower of von Neumann subfactors) to be generated by the identity $1$ and $n-1$ projections $e_1, \dots, e_{n-1}$ subject to the relations:

1. $e_i^2 = e_i$;
2. $e_i e_j = e_j e_i$ whenever $|i - j| > 1$;
3. $e_i e_{i\pm 1} e_i = \dfrac{t}{(1+t)^2}\, e_i$.

**Claim (Markov trace)**

There exists a unique family of linear trace functionals $\operatorname{tr}_n : A_n \to \mathbb{C}$ (compatible with the natural inclusions $A_n \hookrightarrow A_{n+1}$) determined by the three axioms:

1. $\operatorname{tr}_n(1) = 1$;
2. $\operatorname{tr}_n(ab) = \operatorname{tr}_n(ba)$ for all $a, b \in A_n$;
3. $\operatorname{tr}_{n+1}(w e_n) = \dfrac{t}{(1+t)^2}\, \operatorname{tr}_n(w)$ for all $w \in A_n$.

**Definition (Braid group representation $\gamma_t$)**

Define a map $\gamma_t : B_n \to A_n$ on generators by

$$\begin{aligned}
\sigma_i &\longmapsto g_i := \sqrt{t}\,\bigl(t e_i - (1 - e_i)\bigr) = \sqrt{t}\,\bigl((t+1)e_i - 1\bigr), \\
\sigma_i^{-1} &\longmapsto g_i' := \frac{1}{\sqrt{t}}\,\bigl(t^{-1} e_i - (1 - e_i)\bigr) = \frac{1}{\sqrt{t}}\,\bigl((t^{-1}+1)e_i - 1\bigr).
\end{aligned}$$

**Lemma**

$\gamma_t : B_n \to A_n$ is a well-defined group homomorphism.

**Proof.**

We check that the images of the generators satisfy invertibility and the defining relations of $\mathrm{Br}_n$:

1. **Invertibility**: Since $e_i^2 = e_i$, we have

   $$(1 - e_i)^2 = 1 - 2e_i + e_i^2 = 1 - e_i, \qquad e_i(1-e_i) = (1-e_i)e_i = e_i - e_i^2 = 0.$$

   Hence all cross terms vanish upon multiplication, giving

   $$g_i g_i' = \sqrt{t}\cdot\frac{1}{\sqrt{t}}\,\bigl(t e_i - (1 - e_i)\bigr)\bigl(t^{-1} e_i - (1 - e_i)\bigr)
   = e_i^2 + (1-e_i)^2 = e_i + (1-e_i) = 1.$$

   Since $g_i$ and $g_i'$ are both polynomials in the single element $e_i$, they commute, so $g_i' g_i = g_i g_i' = 1$ as well.
2. **Far commutativity**: For $|i - j| > 1$, $e_i e_j = e_j e_i$ immediately implies that $g_i$ and $g_j$ commute: $g_i g_j = g_j g_i$.
3. **Braid relation**: Set $x_i := (t+1)e_i - 1$, so that $g_i = \sqrt{t}\, x_i$. Expanding the first two factors and then right-multiplying by the third gives

   $$\begin{aligned}
   x_i x_{i+1} x_i
   &= \bigl((t+1)e_i - 1\bigr)\bigl((t+1)e_{i+1} - 1\bigr)\bigl((t+1)e_i - 1\bigr) \\
   &= \bigl((t+1)^2 e_i e_{i+1} - (t+1)(e_i + e_{i+1}) + 1\bigr)\bigl((t+1)e_i - 1\bigr) \\
   &= (t+1)^3 e_i e_{i+1} e_i - (t+1)^2(e_i e_{i+1} + e_{i+1} e_i + e_i^2) + (t+1)(2 e_i + e_{i+1}) - 1.
   \end{aligned}$$

   Substituting $e_i e_{i+1} e_i = \frac{t}{(1+t)^2} e_i$ and $e_i^2 = e_i$, the coefficient of $e_i$ simplifies to

   $$(t+1)^3 \frac{t}{(1+t)^2} - (t+1)^2 + 2(t+1)
   = (t+1)\bigl(t - (t+1) + 2\bigr) = t+1.$$

   Consequently,

   $$x_i x_{i+1} x_i = -(t+1)^2(e_i e_{i+1} + e_{i+1} e_i) + (t+1)(e_i + e_{i+1}) - 1.$$

   Because the relation $e_{i+1} e_i e_{i+1} = \frac{t}{(1+t)^2} e_{i+1}$ has the identical form upon swapping $i$ and $i+1$, expanding $x_{i+1} x_i x_{i+1}$ yields the right-hand side with $i$ and $i+1$ interchanged. Since this expression is completely symmetric in $i$ and $i+1$, we obtain $x_i x_{i+1} x_i = x_{i+1} x_i x_{i+1}$. Multiplying both sides by $t^{3/2}$ yields $g_i g_{i+1} g_i = g_{i+1} g_i g_{i+1}$.

∎

**Theorem (Jones, 1985)**

Given an oriented link $L$ represented as the closure $L = \widehat{b}$ of an $n$-strand braid $b \in B_n$, define

$$V_L(t) := \left(-\frac{t+1}{\sqrt{t}}\right)^{n-1} \operatorname{tr}_n\bigl(\gamma_t(b)\bigr).$$

Then $V_L(t)$ depends only on the isotopy class of $\widehat{b}$ and is therefore an invariant of oriented links.

**Proof.**

By Markov's theorem, it suffices to check that $V_{\widehat{b}}(t)$ is invariant under both Markov moves:

- **Markov I (conjugation invariance)**: For any $b, g \in B_n$, since $\gamma_t$ is a group homomorphism, we have $\gamma_t(g^{-1} b g) = \gamma_t(g)^{-1} \gamma_t(b) \gamma_t(g)$. Applying the cyclicity of the trace $\operatorname{tr}_n(uv) = \operatorname{tr}_n(vu)$ with $u = \gamma_t(g)^{-1}$ and $v = \gamma_t(b)\gamma_t(g)$ yields

   $$\operatorname{tr}_n\bigl(\gamma_t(g^{-1} b g)\bigr)
   = \operatorname{tr}_n\bigl(\gamma_t(g)^{-1} \gamma_t(b) \gamma_t(g)\bigr)
   = \operatorname{tr}_n\bigl(\gamma_t(b)\gamma_t(g)\gamma_t(g)^{-1}\bigr)
   = \operatorname{tr}_n\bigl(\gamma_t(b)\bigr).$$

   As the strand count $n$ is unchanged, we conclude $V_{\widehat{g^{-1}bg}}(t) = V_{\widehat{b}}(t)$.
- **Markov II (stabilization invariance)**: For $b \in B_n$, its image $\gamma_t(b)$ lies in the subalgebra $A_n \subset A_{n+1}$. Therefore both compatibility $\operatorname{tr}_{n+1}(\gamma_t(b)) = \operatorname{tr}_n(\gamma_t(b))$ and the third Markov trace axiom $\operatorname{tr}_{n+1}(\gamma_t(b) e_n) = \frac{t}{(1+t)^2}\,\operatorname{tr}_n(\gamma_t(b))$ apply. By linearity of $\operatorname{tr}_{n+1}$,

   $$\begin{aligned}
   \operatorname{tr}_{n+1}\bigl(\gamma_t(b \sigma_n)\bigr)
   &= \sqrt{t}\,\operatorname{tr}_{n+1}\Bigl(\gamma_t(b)\bigl((t+1)e_n - 1\bigr)\Bigr) \\
   &= \sqrt{t}\,\Bigl((t+1)\operatorname{tr}_{n+1}\bigl(\gamma_t(b) e_n\bigr) - \operatorname{tr}_{n+1}\bigl(\gamma_t(b)\bigr)\Bigr) \\
   &= \sqrt{t}\,\operatorname{tr}_n\bigl(\gamma_t(b)\bigr)\left[(t+1)\frac{t}{(1+t)^2} - 1\right] \\
   &= \sqrt{t}\,\operatorname{tr}_n\bigl(\gamma_t(b)\bigr)\left[\frac{t}{1+t} - 1\right]
   = -\frac{\sqrt{t}}{1+t}\,\operatorname{tr}_n\bigl(\gamma_t(b)\bigr).
   \end{aligned}$$

   The extra factor $-\frac{\sqrt{t}}{1+t}$ cancels precisely against the additional normalization factor $-\frac{t+1}{\sqrt{t}}$ arising from increasing $n$ to $n+1$:

   $$V_{\widehat{b \sigma_n}}(t)
   = \left(-\frac{t+1}{\sqrt{t}}\right)^n \left(-\frac{\sqrt{t}}{1+t}\right) \operatorname{tr}_n\bigl(\gamma_t(b)\bigr)
   = \left(-\frac{t+1}{\sqrt{t}}\right)^{n-1} \operatorname{tr}_n\bigl(\gamma_t(b)\bigr) = V_{\widehat{b}}(t).$$

   Similarly, for $\sigma_n^{-1}$, using $(t^{-1}+1)t = 1+t$ we compute

   $$\begin{aligned}
   \operatorname{tr}_{n+1}\bigl(\gamma_t(b \sigma_n^{-1})\bigr)
   &= \frac{1}{\sqrt{t}}\,\operatorname{tr}_n\bigl(\gamma_t(b)\bigr)\left[(t^{-1}+1)\frac{t}{(1+t)^2} - 1\right] \\
   &= \frac{1}{\sqrt{t}}\,\operatorname{tr}_n\bigl(\gamma_t(b)\bigr)\left[\frac{1}{1+t} - 1\right] \\
   &= \frac{1}{\sqrt{t}}\left(-\frac{t}{1+t}\right)\operatorname{tr}_n\bigl(\gamma_t(b)\bigr)
   = -\frac{\sqrt{t}}{1+t}\,\operatorname{tr}_n\bigl(\gamma_t(b)\bigr),
   \end{aligned}$$

   which produces the exact same proportionality factor and hence gives $V_{\widehat{b \sigma_n^{-1}}}(t) = V_{\widehat{b}}(t)$.

∎

**Proposition (Basic Properties of the Jones Polynomial)**

1. $V_L(t)$ is a Laurent polynomial in $\sqrt{t}$ (i.e., $V_L(t) \in \mathbb{Z}[t^{\pm 1/2}]$), called the **Jones polynomial** of the link $L \subset S^3$.
2. If $\overline{L}$ denotes the mirror image of $L$, then $V_{\overline{L}}(t) = V_L(t^{-1})$.
3. For the **connected sum** $L_1 \# L_2$ of two links, the Jones polynomial is multiplicative:

   $$V_{L_1 \# L_2}(t) = V_{L_1}(t) \cdot V_{L_2}(t).$$

![](assets/posts/low-dim-topology/fig_006.svg)

**Example (Jones Polynomials of Basic Links)**

1. **The unknot** $O = \widehat{1}$ ($n=1$):

   $$V_O(t) = \left(-\frac{t+1}{\sqrt{t}}\right)^{0} \operatorname{tr}_1(1) = 1.$$
2. **The Hopf link** $H = \widehat{\sigma_1^2}$ ($n=2$): Because $e_1$ and $1 - e_1$ are orthogonal idempotents ($e_1^2 = e_1$, $(1-e_1)^2 = 1-e_1$, $e_1(1-e_1) = 0$), powers of $g_1 = \sqrt{t}\bigl(t e_1 - (1-e_1)\bigr)$ can be computed componentwise:

   $$g_1^2 = t\bigl(t^2 e_1 + (1 - e_1)\bigr) = t\bigl((t^2 - 1)e_1 + 1\bigr).$$

   Taking the trace in $A_2$ and using $\operatorname{tr}_2(e_1) = \frac{t}{(t+1)^2}\operatorname{tr}_1(1) = \frac{t}{(t+1)^2}$ together with $t^2 - 1 = (t-1)(t+1)$ yields

   $$\begin{aligned}
   V_H(t) &= -\frac{t+1}{\sqrt{t}} \cdot t\Bigl((t^2 - 1)\operatorname{tr}_2(e_1) + \operatorname{tr}_2(1)\Bigr) \\
   &= -(t+1)\sqrt{t}\left((t^2 - 1)\frac{t}{(t+1)^2} + 1\right) \\
   &= -(t+1)\sqrt{t}\left(\frac{t^2 - t}{t+1} + 1\right)
   = -(t+1)\sqrt{t}\cdot\frac{t^2 + 1}{t+1}
   = -\sqrt{t}\,(t^2 + 1).
   \end{aligned}$$

   Since $V_{\overline{H}}(t) = V_H(t^{-1}) = -t^{-1/2}(t^{-2}+1) \neq V_H(t)$, we deduce $H \not\simeq \overline{H}$; that is, the Hopf link is chiral (not isotopic to its mirror image).
3. **The trefoil knot** $T = \widehat{\sigma_1^3}$ ($n=2$): Again using the orthogonal idempotents $e_1$ and $1 - e_1$, we compute

   $$g_1^3 = g_1^2 \cdot g_1 = t^{3/2}\bigl(t^3 e_1 - (1 - e_1)\bigr) = t^{3/2}\bigl((t^3 + 1)e_1 - 1\bigr).$$

   Noting the factorization $t^3 + 1 = (t+1)(t^2 - t + 1)$ and canceling the common factor $t+1$ gives

   $$\begin{aligned}
   V_T(t) &= -\frac{t+1}{\sqrt{t}}\cdot t^{3/2}\left((t^3+1)\frac{t}{(t+1)^2} - 1\right) \\
   &= -t(t+1)\left(\frac{t(t^2 - t + 1)}{t+1} - 1\right) \\
   &= -t\bigl(t^3 - t^2 + t - (t + 1)\bigr) = -t(t^3 - t^2 - 1) = -t^4 + t^3 + t.
   \end{aligned}$$

   Clearly $V_T(t) \neq V_T(t^{-1}) = V_{\overline{T}}(t)$, so the trefoil is not isotopic to its mirror image: $T \not\simeq \overline{T}$. This illustrates how the Jones polynomial detects chirality where the Alexander polynomial fails.

Moreover, any three oriented links $L_+, L_-, L_0$ that are identical outside a single local crossing as shown below (physically reflecting a linear dependence in a two-dimensional Hilbert space) satisfy an **oriented skein relation**:

![](assets/posts/low-dim-topology/fig_007.svg)

**Theorem (Oriented Skein Relation for the Jones Polynomial)**

Under the crossing sign convention of the braid representation $\gamma_t$ above (where $\sigma_i$ corresponds to $L_-$ and $\sigma_i^{-1}$ corresponds to $L_+$), the Jones polynomial satisfies

$$\frac{1}{t}\, V_{L_-}(t) - t\, V_{L_+}(t) = \left(\sqrt{t} - \frac{1}{\sqrt{t}}\right) V_{L_0}(t).$$

**Proof.**

In the algebra $A_n$, form the linear combination of $g_i$ and $g_i'$ that eliminates the projection $e_i$:

$$\begin{aligned}
\frac{1}{t}\, g_i - t\, g_i'
&= \frac{1}{\sqrt{t}}\bigl((t+1)e_i - 1\bigr) - \sqrt{t}\bigl((t^{-1}+1)e_i - 1\bigr) \\
&= \frac{1}{\sqrt{t}}\Bigl[\bigl((t+1)e_i - 1\bigr) - \bigl((1+t)e_i - t\bigr)\Bigr] \\
&= \frac{t - 1}{\sqrt{t}}\cdot 1 = \left(\sqrt{t} - \frac{1}{\sqrt{t}}\right)\cdot 1.
\end{aligned}$$

By Alexander's theorem (applied while preserving the local crossing orientation), we may realize the triple $(L_-, L_+, L_0)$ as closures of $n$-strand braids differing only at a single crossing:

$$L_- = \widehat{b_1 \sigma_i b_2}, \qquad L_+ = \widehat{b_1 \sigma_i^{-1} b_2}, \qquad L_0 = \widehat{b_1 b_2} \qquad (b_1, b_2 \in B_n).$$

Left-multiplying the algebraic identity by $\gamma_t(b_1)$ and right-multiplying by $\gamma_t(b_2)$ yields

$$\frac{1}{t}\,\gamma_t(b_1 \sigma_i b_2) - t\,\gamma_t(b_1 \sigma_i^{-1} b_2)
= \left(\sqrt{t} - \frac{1}{\sqrt{t}}\right)\gamma_t(b_1 b_2).$$

Applying the linear trace $\operatorname{tr}_n$ and multiplying both sides by $\bigl(-\frac{t+1}{\sqrt{t}}\bigr)^{n-1}$ gives the desired skein relation.

∎

**Remark**

Under the opposite crossing convention (replacing $t$ by $t^{-1}$, as in the Kauffman bracket approach of Section 2.3), $L_+$ and $L_-$ interchange and the skein relation reads $t^{-1} V_{L_+}(t) - t V_{L_-}(t) = (t^{1/2} - t^{-1/2}) V_{L_0}(t)$. Together with the normalization $V_O(t) = 1$, this skein relation uniquely determines the Jones polynomial of all oriented links by induction on crossing number.

**Example**

We recompute the Jones polynomial of the trefoil knot $T = \widehat{\sigma_1^3}$ via the skein relation. Reversing one crossing of $T$ gives the unknot $O = \widehat{\sigma_1}$, while smoothing it gives the Hopf link $H = \widehat{\sigma_1^2}$. Thus

$$\frac{1}{t}\, V_T - t\, V_O = \left(\sqrt{t} - \frac{1}{\sqrt{t}}\right) V_H,$$

whence

$$V_T(t) = t\left[t \cdot 1 + \left(\sqrt{t} - \frac{1}{\sqrt{t}}\right)\bigl(-\sqrt{t}(t^2+1)\bigr)\right]
= t\bigl(t - (t-1)(t^2+1)\bigr) = -t(t^3 - t^2 - 1),$$

in complete agreement with the trace calculation above.

### 2.3 The Kauffman Bracket and the State Sum Model

*Reference*: L. H. Kauffman, *State Models and the Jones Polynomial* (1987).

**Key idea**: First forget the orientation of a link and construct a polynomial on unoriented link diagrams that is invariant under $\mathrm{R2}$ and $\mathrm{R3}$; then restore orientation and compensate for the $\mathrm{R1}$ framing factor using the writhe.

**Fact**

Two unoriented planar link diagrams represent the same link if and only if they are connected by a finite sequence of Reidemeister moves $\mathrm{R1}, \mathrm{R2}, \mathrm{R3}$ (and planar isotopy).

**Definition (Kauffman bracket)**

For an unoriented link diagram $K$, its **Kauffman bracket** $\langle K \rangle \in \mathbb{Z}[A, B, d]$ is uniquely determined by the following three axioms (the **unoriented skein relations**):

- **(i)** $\bigl\langle \,\bigcirc\, \bigr\rangle = 1$;
- **(ii)** $\bigl\langle \,\bigcirc \cup K \bigr\rangle = d\,\langle K \rangle$;
- **(iii)** local crossing expansion:

   $$\bigl\langle \,\mathsf{X}_{\backslash}\, \bigr\rangle = A\,\bigl\langle \,\asymp\, \bigr\rangle + B\,\bigl\langle \,\mathord{)(}\, \bigr\rangle
   \quad\Longleftrightarrow\quad
   \bigl\langle \,\mathsf{X}_{/}\, \bigr\rangle = A\,\bigl\langle \,\mathord{)(}\, \bigr\rangle + B\,\bigl\langle \,\asymp\, \bigr\rangle.$$

**Proposition (State Sum Formula)**

Let $K$ be a link diagram with $n$ crossings. Independently choosing either the $A$-smoothing or the $B$-smoothing at each crossing yields $2^n$ **states** $S$. Each state $S$ resolves $K$ into $|S|$ disjoint planar circles and carries a weight monomial $\langle K \mid S \rangle = A^{a(S)} B^{b(S)}$, where $a(S)$ and $b(S)$ count the $A$- and $B$-choices in $S$. Then

$$\langle K \rangle = \sum_{S} \langle K \mid S \rangle\, d^{|S| - 1}.$$

**Proof.**

We proceed by induction on the crossing number $n$. When $n = 0$, the diagram $K$ consists of $k \ge 1$ disjoint simple closed curves; there is a unique state $S$ with $|S| = k$ and $\langle K \mid S \rangle = 1$. Applying axiom (ii) $k-1$ times and axiom (i) once gives $\langle K \rangle = d^{k-1} = \langle K \mid S \rangle d^{|S|-1}$.

Suppose the formula holds for all diagrams with fewer than $n$ crossings ($n \ge 1$). Choose any crossing of $K$ and expand by axiom (iii) as $\langle K \rangle = A\langle K_A \rangle + B\langle K_B \rangle$, where $K_A$ and $K_B$ each have $n-1$ crossings. The $2^n$ states of $K$ partition cleanly into those taking the $A$-channel at the chosen crossing (in bijection with states $S_A$ of $K_A$, having weight $A\langle K_A \mid S_A \rangle$ and $|S_A|$ circles) and those taking the $B$-channel (in bijection with states $S_B$ of $K_B$, having weight $B\langle K_B \mid S_B \rangle$ and $|S_B|$ circles). Applying the induction hypothesis to $K_A$ and $K_B$ yields

$$\langle K \rangle
= A\sum_{S_A}\langle K_A \mid S_A\rangle d^{|S_A|-1} + B\sum_{S_B}\langle K_B \mid S_B\rangle d^{|S_B|-1}
= \sum_{S} \langle K \mid S \rangle\, d^{|S|-1}.$$

∎

**Lemma ($\mathrm{R2}$ Invariance)**

Expanding the two crossings in a local $\mathrm{R2}$ configuration gives

$$\bigl\langle \,\mathsf{R}_2\, \bigr\rangle
= (A^2 + B^2 + d\,AB)\,\bigl\langle \,\asymp\, \bigr\rangle
+ AB\,\bigl\langle \,\Vert\, \bigr\rangle.$$

Hence the Kauffman bracket is invariant under $\mathrm{R2}$ (i.e., $\bigl\langle \,\mathsf{R}_2\, \bigr\rangle = \bigl\langle \,\Vert\, \bigr\rangle$ for every ambient diagram) if and only if

$$AB = 1, \qquad A^2 + B^2 + d\,AB = 0,$$

or equivalently

$$B = A^{-1}, \qquad d = -(A^2 + A^{-2}).$$

The coefficient ring thereby specializes from $\mathbb{Z}[A, B, d]$ to the Laurent polynomial ring $\mathbb{Z}[A^{\pm 1}]$.

**Proof.**

In the local diagram $\mathsf{R}_2$, the upper crossing is of type $\mathsf{X}_{/}$ and the lower crossing is of type $\mathsf{X}_{\backslash}$. Expanding the upper crossing first by axiom (iii) produces a vertical smoothing (weight $A$) and a horizontal cup/cap smoothing (weight $B$):

- Taking the $A$-smoothing at the top feeds the two strands directly into the lower $\mathsf{X}_{\backslash}$ crossing; expanding that lower crossing gives $\asymp$ in the $A$-channel (weight $A^2$) and two parallel strands $\Vert$ in the $B$-channel (weight $AB$).
- Taking the $B$-smoothing at the top creates a cup above and a cap bridging the top endpoints of the lower $\mathsf{X}_{\backslash}$ crossing; expanding the lower crossing closes that middle bridge into a free circle $(\asymp \sqcup \bigcirc)$ in the $A$-channel (weight $BA = AB$), and straightens it into a bottom cap giving $\asymp$ again in the $B$-channel (weight $B^2$).

Summing all four contributions and applying axiom (ii) ($\langle (\asymp \sqcup \bigcirc) \rangle = d\langle \asymp \rangle$) gives

$$\begin{aligned}
\bigl\langle \,\mathsf{R}_2\, \bigr\rangle
&= A^2\,\bigl\langle \,\asymp\, \bigr\rangle
+ AB\,\bigl\langle \,\Vert\, \bigr\rangle
+ AB\,\bigl\langle \,(\asymp \sqcup \bigcirc)\, \bigr\rangle
+ B^2\,\bigl\langle \,\asymp\, \bigr\rangle \\
&= (A^2 + B^2 + d\,AB)\,\bigl\langle \,\asymp\, \bigr\rangle
+ AB\,\bigl\langle \,\Vert\, \bigr\rangle.
\end{aligned}$$

Since $\langle \asymp \rangle$ and $\langle \Vert \rangle$ vary independently over ambient diagrams, the identity $\langle \mathsf{R}_2 \rangle = \langle \Vert \rangle$ holds universally if and only if $AB = 1$ and $A^2 + B^2 + d\,AB = 0$, giving $B = A^{-1}$ and $d = -(A^2 + A^{-2})$.

∎

**Lemma ($\mathrm{R2} \implies \mathrm{R3}$)**

Whenever the Kauffman bracket is $\mathrm{R2}$-invariant, it is automatically $\mathrm{R3}$-invariant.

**Proof.**

Apply the unoriented skein relation to the diagonal crossing on the left-hand side of $\mathrm{R3}$, and then use $\mathrm{R2}$ on the first term to slide the horizontal over-strand past the cup/cap:

![](assets/posts/low-dim-topology/fig_008.svg)

In the second term, sliding the horizontal strand vertically is simply a planar isotopy, so the two sides agree.

∎

**Proposition (Behavior under $\mathrm{R1}$)**

With $B = A^{-1}$ and $d = -(A^2 + A^{-2})$, positive and negative local curls satisfy

$$\bigl\langle \,\mathrm{curl}_+\, \bigr\rangle = (-A^3)\,\bigl\langle \,\relbar\, \bigr\rangle, \qquad
\bigl\langle \,\mathrm{curl}_-\, \bigr\rangle = (-A^{-3})\,\bigl\langle \,\relbar\, \bigr\rangle.$$

**Proof.**

Expanding the crossing of the positive curl $\mathrm{curl}_+$, the $A$-smoothing splits off a free circle while the $A^{-1}$-smoothing straightens the strand:

$$\begin{aligned}
\bigl\langle \,\mathrm{curl}_+\, \bigr\rangle
&= A\,\bigl\langle \,(\relbar \sqcup \bigcirc)\, \bigr\rangle + A^{-1}\,\bigl\langle \,\relbar\, \bigr\rangle
= (A d + A^{-1})\,\bigl\langle \,\relbar\, \bigr\rangle \\
&= \bigl(-A(A^2+A^{-2}) + A^{-1}\bigr)\,\bigl\langle \,\relbar\, \bigr\rangle
= (-A^3)\,\bigl\langle \,\relbar\, \bigr\rangle.
\end{aligned}$$

Similarly, for the negative curl $\mathrm{curl}_-$, the $A$-smoothing straightens the strand and the $A^{-1}$-smoothing splits off a free circle:

$$\begin{aligned}
\bigl\langle \,\mathrm{curl}_-\, \bigr\rangle
&= A\,\bigl\langle \,\relbar\, \bigr\rangle + A^{-1}\,\bigl\langle \,(\relbar \sqcup \bigcirc)\, \bigr\rangle
= (A + A^{-1} d)\,\bigl\langle \,\relbar\, \bigr\rangle \\
&= \bigl(A - A^{-1}(A^2 + A^{-2})\bigr)\,\bigl\langle \,\relbar\, \bigr\rangle
= (-A^{-3})\,\bigl\langle \,\relbar\, \bigr\rangle.
\end{aligned}$$

∎

To cancel the factors $(-A)^{\pm 3}$ induced by $\mathrm{R1}$, we restore orientations and introduce the writhe.

**Definition (Writhe and Normalized Kauffman Polynomial)**

Assign to each crossing $c$ of an oriented link diagram $K$ a sign $\varepsilon_c \in \{+1, -1\}$ by the right-hand rule:

![](assets/posts/low-dim-topology/fig_009.svg)

The **writhe** of $K$ is the sum of all crossing signs,

$$w(K) := \sum_{c \in \mathrm{Crossing}(K)} \varepsilon_c,$$

and the **normalized Kauffman polynomial** is defined by

$$f[K](A) := (-A)^{-3 w(K)} \langle K \rangle \in \mathbb{Z}[A^{\pm 1}].$$

**Theorem (Kauffman)**

$f[K](A)$ is invariant under all three Reidemeister moves and is therefore a topological invariant of oriented links.

**Proof.**

We check the behavior of both $w(K)$ and $\langle K \rangle$ under each Reidemeister move:

- **$\mathrm{R2}$ move**: Regardless of whether the two participating strands are oriented parallel or antiparallel, the two newly created crossings always have opposite signs ($+1$ and $-1$), leaving $w(K)$ unchanged. Since $\langle K \rangle$ is $\mathrm{R2}$-invariant, $f[K](A)$ is invariant.
- **$\mathrm{R3}$ move**: Sliding the third strand across the crossing of the other two preserves the over/under information and orientation at each of the three crossings individually, so $w(K)$ is unchanged. Together with $\mathrm{R3}$-invariance of $\langle K \rangle$, this implies $f[K](A)$ is invariant.
- **$\mathrm{R1}$ move**: Regardless of whether the horizontal strand is oriented leftward or rightward, introducing a positive curl $\mathrm{curl}_+$ creates a crossing of sign $\varepsilon = +1$ (so $w \mapsto w(K) + 1$) while multiplying $\langle K \rangle$ by $-A^3 = (-A)^3$. Hence

   $$f[K_+](A) = (-A)^{-3(w(K)+1)} (-A^3)\langle K \rangle = (-A)^{-3w(K)}\langle K \rangle = f[K](A).$$

   Similarly, introducing a negative curl $\mathrm{curl}_-$ creates a crossing of sign $\varepsilon = -1$ ($w \mapsto w(K) - 1$) while multiplying $\langle K \rangle$ by $-A^{-3} = (-A)^{-3}$, giving

   $$f[K_-](A) = (-A)^{-3(w(K)-1)} (-A^{-3})\langle K \rangle = (-A)^{-3w(K)}\langle K \rangle = f[K](A).$$

Therefore $f[K](A)$ is an ambient isotopy invariant of oriented links.

∎

**Theorem (Equivalence of the Kauffman Bracket and the Jones Polynomial)**

Setting $A = t^{-1/4}$, we have

$$V_K(t) = f[K]\big|_{A = t^{-1/4}}.$$

**Proof.**

For the unknot we clearly have $f[\bigcirc] = (-A)^0 \langle \bigcirc \rangle = 1$. Since the oriented skein relation together with this normalization uniquely determines the Jones polynomial, it suffices to verify the oriented skein relation for $f[K]$. Apply the Kauffman expansion to a pair of unoriented diagrams differing at a single crossing:

$$\begin{aligned}
\bigl\langle \,\mathsf{X}_{\backslash}\, \bigr\rangle &= A\,\bigl\langle \,\asymp\, \bigr\rangle + A^{-1}\,\bigl\langle \,\mathord{)(}\, \bigr\rangle, \\
\bigl\langle \,\mathsf{X}_{/}\, \bigr\rangle &= A^{-1}\,\bigl\langle \,\asymp\, \bigr\rangle + A\,\bigl\langle \,\mathord{)(}\, \bigr\rangle.
\end{aligned}$$

Multiplying the first equation by $A$, the second by $A^{-1}$, and subtracting eliminates the $\bigl\langle \,\mathord{)(}\, \bigr\rangle$ term:

$$A\,\bigl\langle \,\mathsf{X}_{\backslash}\, \bigr\rangle - A^{-1}\,\bigl\langle \,\mathsf{X}_{/}\, \bigr\rangle
= (A^2 - A^{-2})\,\bigl\langle \,\asymp\, \bigr\rangle.$$

Now orient both strands rightward and let $w_0$ denote the sum of signs of all crossings outside the depicted region. Then the first term on the left has a positive crossing (writhe $w_0+1$), the second has a negative crossing (writhe $w_0-1$), and the smoothed diagram on the right has writhe $w_0$. Substituting $\langle K \rangle = (-A)^{3 w(K)} f[K]$ and canceling the common factor $(-A)^{3w_0}$ yields

$$A(-A)^3\, f\bigl[\,L_+\,\bigr] - A^{-1}(-A)^{-3}\, f\bigl[\,L_-\,\bigr]
= (A^2 - A^{-2})\, f\bigl[\,L_0\,\bigr].$$

Since $A(-A)^3 = -A^4$ and $-A^{-1}(-A)^{-3} = +A^{-4}$, multiplying both sides by $-1$ produces

$$A^4\, f\bigl[\,L_+\,\bigr] - A^{-4}\, f\bigl[\,L_-\,\bigr]
= (A^{-2} - A^2)\, f\bigl[\,L_0\,\bigr].$$

Substituting $A = t^{-1/4}$ (so $A^4 = t^{-1}$, $A^{-4} = t$, $A^{-2} = t^{1/2}$, $A^2 = t^{-1/2}$) recovers the standard oriented skein relation $t^{-1} V_{L_+} - t V_{L_-} = (t^{1/2} - t^{-1/2}) V_{L_0}$.

∎

**Example (Computing the Hopf Link via the Kauffman Bracket)**

Consider the Hopf link $H_-$ shown below with both circles oriented counterclockwise. By the right-hand rule, both crossings have sign $\varepsilon = -1$, so the writhe is $w(H_-) = -2$. Expanding the upper crossing (of type $\mathsf{X}_{/}$) via axiom (iii) yields

![](assets/posts/low-dim-topology/fig_010.svg)

The two resulting diagrams are planar isotopic to unknotted circles carrying a single positive curl $\mathrm{curl}_+$ and a single negative curl $\mathrm{curl}_-$, respectively, so the $\mathrm{R1}$ rule gives $-A^3$ and $-A^{-3}$. Multiplying by the writhe normalization factor $(-A)^{-3(-2)} = (-A)^6 = A^6$ and setting $A = t^{-1/4}$, we obtain

$$f[H_-] = (-A)^6 \bigl(-(A^4 + A^{-4})\bigr) = -(A^{10} + A^2) = -(t^{-5/2} + t^{-1/2}),$$

which matches the mirror-image value $V_{\overline{H}}(t) = V_H(t^{-1})$ of our earlier calculation $V_H(t) = -(t^{5/2} + t^{1/2})$.

## Chapter 3: Topological Quantum Field Theories and Frobenius Algebras

### 3.1 Categories, Functors, and Cobordism Categories

In the preceding chapter, the Kauffman bracket sent planar circles to scalars and local crossings to linear combinations. To place such topological invariants inside a systematic algebraic framework—and to lay the foundation for Khovanov homology in the next chapter—we now introduce the categorical language of **topological quantum field theories** (TQFTs) and study low-dimensional cobordism categories together with their algebraic classification.

**Definition ($k$-linear category)**

Let $k$ be a field. A **$k$-linear category** $\mathcal{C}$ consists of:

1. a class of **objects**, denoted $\operatorname{Ob}(\mathcal{C})$;
2. for each pair of objects $X, Y \in \mathcal{C}$, a $k$-vector space $\operatorname{Hom}_{\mathcal{C}}(X, Y)$ of **morphisms** from $X$ to $Y$, equipped with:

   - **(2-1)** **composition**: an associative $k$-linear map

      $$\operatorname{Hom}_{\mathcal{C}}(Y, Z) \otimes_k \operatorname{Hom}_{\mathcal{C}}(X, Y) \longrightarrow \operatorname{Hom}_{\mathcal{C}}(X, Z), \qquad g \otimes f \longmapsto g \circ f;$$
   - **(2-2)** **identity morphisms**: for each object $X$, an element $\mathrm{id}_X \in \operatorname{Hom}_{\mathcal{C}}(X, X)$ such that for all $f \in \operatorname{Hom}_{\mathcal{C}}(X, Y)$ and $g \in \operatorname{Hom}_{\mathcal{C}}(Z, X)$,

      $$f \circ \mathrm{id}_X = f, \qquad \mathrm{id}_X \circ g = g.$$

**Example**

Standard examples of categories include:

1. the category of sets $\mathsf{Set}$ (an ordinary category, not $k$-linear);
2. the category $\mathsf{Vect}_k$ of vector spaces over a field $k$;
3. the category $\mathsf{Mod}\text{-}R$ of modules over a ring $R$ (whose morphisms are $R$-module homomorphisms).

**Definition (Functor)**

Let $\mathcal{C}$ and $\mathcal{D}$ be ($k$-linear) categories. A **functor** $F : \mathcal{C} \to \mathcal{D}$ consists of:

1. on **objects**: an assignment $\operatorname{Ob}(\mathcal{C}) \to \operatorname{Ob}(\mathcal{D})$, $C \mapsto F(C)$;
2. on **morphisms**: an assignment sending each morphism $f : C \to C'$ to a morphism $F(f) : F(C) \to F(C')$ (required to be $k$-linear if $F$ is a $k$-linear functor),

such that $F(\mathrm{id}_C) = \mathrm{id}_{F(C)}$ and $F(f \circ g) = F(f) \circ F(g)$:

![](assets/posts/low-dim-topology/fig_011.svg)

**Definition (Cobordism category $n\mathsf{Cob}$)**

The $n$-dimensional oriented **cobordism category** $n\mathsf{Cob}$ is defined as follows:

- **Objects**: closed (compact, without boundary) oriented smooth $(n-1)$-manifolds $\Sigma^{n-1}$;
- **Morphisms**: the morphism set $\operatorname{Hom}_{n\mathsf{Cob}}(\Sigma_1, \Sigma_2)$ consists of equivalence classes of compact oriented $n$-manifolds $M^n$ with oriented boundary

   $$\partial M = (-\Sigma_1) \sqcup \Sigma_2$$

   (written $M^n : \Sigma_1 \to \Sigma_2$), modulo boundary-preserving diffeomorphism (or isotopy);
- **Composition**: the composite $M_2 \circ M_1$ is formed by **gluing** $M_1$ and $M_2$ along their common boundary $\Sigma_2$.

![](assets/posts/low-dim-topology/fig_012.svg)

**Definition (Topological Quantum Field Theory, TQFT)**

An **$((n-1)+1)$-dimensional topological quantum field theory** (TQFT) is a symmetric monoidal functor

$$F : n\mathsf{Cob} \longrightarrow \mathsf{Vect}_k^{\mathrm{fin}},$$

which assigns to each closed $(n-1)$-manifold $\Sigma^{n-1}$ its state space (physically, a Hilbert space of states) $F(\Sigma^{n-1})$, to each cobordism $M : \Sigma_1 \to \Sigma_2$ a linear map $F(M) : F(\Sigma_1) \to F(\Sigma_2)$, and sends disjoint unions to tensor products:

$$F(\Sigma \sqcup \Sigma') = F(\Sigma) \otimes_k F(\Sigma').$$

Since the empty manifold $\varnothing$ is the monoidal unit for disjoint union ($\Sigma \sqcup \varnothing = \Sigma$), a symmetric monoidal functor automatically preserves the unit object, so the empty manifold maps to the ground field (one can also read off $\dim_k F(\varnothing) = 1$ from $F(\Sigma) \cong F(\Sigma) \otimes_k F(\varnothing)$ whenever $F$ is nontrivial):

$$F(\varnothing) = k.$$

In particular, any closed $n$-manifold $M^n$ has empty boundary and may be viewed as a morphism $\varnothing \to \varnothing$; thus $F(M^n) \in \operatorname{End}_k(k) \cong k$ (determined by the scalar $F(M^n)(1) \in k$) produces a numerical topological invariant (the partition function in physics). If we cut $M^n$ along a closed codimension-$1$ submanifold $\Sigma^{n-1}$ into two halves $M_1^n : \varnothing \to \Sigma^{n-1}$ and $M_2^n : \Sigma^{n-1} \to \varnothing$, then $M^n = M_2^n \circ M_1^n$, so functoriality yields $F(M^n) = F(M_2^n) \circ F(M_1^n) : k \to F(\Sigma) \to k$. Tracking $1 \in k$ sends $1$ first to a vector $v := F(M_1^n)(1) \in F(\Sigma)$ and then evaluates it against the covector $\omega^* := F(M_2^n) \in F(\Sigma)^*$, expressing $F(M^n)$ as the natural pairing $F(M^n)(1) = \omega^*(v) = \langle v, \omega^* \rangle$:

![](assets/posts/low-dim-topology/fig_013.svg)

### 3.2 $(0+1)$-Dimensional TQFTs and Finite-Dimensional Dual Spaces

As a warm-up for higher-dimensional TQFTs, we examine the simplest case $n = 1$: even for one-dimensional cobordisms, the functorial axioms already force state spaces to be finite-dimensional and uniquely determine duals.

**Example ($(0+1)$-dimensional TQFT)**

Take $n = 1$ and consider a symmetric monoidal functor $F : 1\mathsf{Cob} \to \mathsf{Vect}_k$. A closed oriented $0$-manifold is a finite collection of positively and negatively oriented points; denote the images of a single positive and negative point by

$$F(+) = V, \qquad F(-) = W.$$

Oriented $1$-dimensional cobordisms consist of oriented arcs and circles. The four elementary cup and cap cobordisms induce pairings and copairings:

![](assets/posts/low-dim-topology/fig_014.svg)

Recall the two equivalent characterizations of the **tensor product** of vector spaces:

1. **Universal property**: there is a bilinear map $V \times W \to V \otimes W$ such that every bilinear map $V \times W \to U$ factors uniquely through a linear map $V \otimes W \to U$:

   ![](assets/posts/low-dim-topology/fig_015.svg)
2. **Quotient construction**: $V \otimes W$ is the free vector space on $V \times W$ modulo the bilinearity relations

   $$(kv, w) \sim (v, kw), \qquad (v_1 + v_2, w) \sim (v_1, w) + (v_2, w), \qquad (v, w_1 + w_2) \sim (v, w_1) + (v, w_2).$$

Now consider the **zig-zag (snake) isotopy** in $1\mathsf{Cob}$: a straight interval is isotopic to an S-shaped curve. Slicing the S-curve vertically and applying $F$ requires the resulting composite linear map to equal $\mathrm{id}_V$:

![](assets/posts/low-dim-topology/fig_016.svg)

Write the image of $1 \in k$ under the copairing $f : k \to W \otimes V$ as a finite sum (as every element of a tensor product is):

$$f(1) = \sum_{i=1}^n w_i \otimes v_i \qquad (w_i \in W,\; v_i \in V),$$

and denote the pairing by $g : V \otimes W \to k$. Tracking an arbitrary $v \in V$ through $(g \otimes \mathrm{id}_V) \circ (\mathrm{id}_V \otimes f) = \mathrm{id}_V$ yields

$$v \longmapsto v \otimes 1 \longmapsto v \otimes \sum_{i=1}^n w_i \otimes v_i \longmapsto \sum_{i=1}^n g(v \otimes w_i)\, v_i = v.$$

Symmetrically, bending a negative ($-$) strand into the opposite S-curve gives $(\mathrm{id}_W \otimes g) \circ (f \otimes \mathrm{id}_W) = \mathrm{id}_W$, which on any $w \in W$ reads

$$w \longmapsto 1 \otimes w \longmapsto \sum_{i=1}^n w_i \otimes v_i \otimes w \longmapsto \sum_{i=1}^n g(v_i \otimes w)\, w_i = w.$$

These two snake identities rigorously yield three striking consequences:

1. **Finite-dimensionality**: For every $v \in V$, the vector $v = \sum_{i=1}^n g(v \otimes w_i) v_i$ lies in $\operatorname{span}_k\{v_1, \dots, v_n\}$, so $V$ is necessarily **finite-dimensional** ($\dim_k V \le n < \infty$); likewise $W$ is spanned by $\{w_1, \dots, w_n\}$ and is finite-dimensional. Thus, even if the target of a TQFT is allowed to be all of $\mathsf{Vect}_k$, the $(0+1)$-dimensional snake isotopy automatically forces the state spaces to be finite-dimensional.
2. **Canonical duality $W \cong V^*$**: The pairing $g$ induces a linear map

   $$\Phi : W \longrightarrow V^*, \qquad \Phi(w)(v) := g(v \otimes w).$$

   We verify that $\Phi$ is an isomorphism:

   - *Injectivity*: If $\Phi(w) = 0$, then $g(v \otimes w) = 0$ for all $v \in V$; substituting this into the second snake identity yields $w = \sum_{i=1}^n g(v_i \otimes w) w_i = 0$.
   - *Surjectivity*: Given any $\varphi \in V^*$, set $w_\varphi := \sum_{i=1}^n \varphi(v_i) w_i \in W$. Then for every $v \in V$,

      $$\Phi(w_\varphi)(v)
      = \sum_{i=1}^n \varphi(v_i)\, g(v \otimes w_i)
      = \varphi\!\left(\sum_{i=1}^n g(v \otimes w_i)\, v_i\right)
      = \varphi(v),$$

      so $\Phi(w_\varphi) = \varphi$.
3. **Explicit pairing and copairing**: Identifying $W$ with $V^*$ via $\Phi$, the pairing $g$ becomes natural evaluation:

   $$g : V \otimes V^* \longrightarrow k, \qquad (v, \varphi) \longmapsto \varphi(v).$$

   Choose any basis $\{e_1, \dots, e_d\}$ of $V$ with dual basis $\{e_1^*, \dots, e_d^*\} \subset V^*$, and write $(\Phi \otimes \mathrm{id}_V)(f(1)) \in V^* \otimes V$ uniquely as $\sum_{j=1}^d \psi_j \otimes e_j$ ($\psi_j \in V^*$). For every $v \in V$, the first snake identity says $\sum_{j=1}^d \psi_j(v) e_j = v = \sum_{j=1}^d e_j^*(v) e_j$; by linear independence of $\{e_j\}$ we conclude $\psi_j = e_j^*$. Hence

   $$f : k \longrightarrow V^* \otimes V, \qquad 1 \longmapsto \sum_{j=1}^d e_j^* \otimes e_j,$$

   an expression automatically independent of the choice of basis $\{e_j\}$.

**Remark**

Under the canonical isomorphism $V^* \otimes V \cong \operatorname{Hom}_k(V, V)$ sending $\varphi \otimes u$ to the linear map $v \mapsto \varphi(v) u$, the element $\alpha = f(1) = \sum_{j=1}^d e_j^* \otimes e_j$ corresponds precisely to the identity operator $\mathrm{id}_V$, giving another conceptual explanation for its basis-independence.

**Exercise**

Compute the value $F\bigl(\,\circlearrowleft\,\bigr)$ of an oriented circle in a $(0+1)$-dimensional TQFT.

*Solution.* Slicing the oriented circle vertically along its midpoint decomposes it into the copairing $f : k \to V^* \otimes V$ followed by the symmetric pairing $g' : V^* \otimes V \to k$ (obtained by composing the symmetry isomorphism $\tau : V^* \otimes V \xrightarrow{\sim} V \otimes V^*$ with $g$, so $\varphi \otimes v \mapsto \varphi(v)$). Tracking $1 \in k$ gives

$$1 \overset{\;f\;}{\longmapsto} \sum_{j=1}^d e_j^* \otimes e_j \overset{\;g'\;}{\longmapsto} \sum_{j=1}^d e_j^*(e_j) = \sum_{j=1}^d 1 = \dim_k V.$$

Hence $F\bigl(\,\circlearrowleft\,\bigr) = \dim_k V = \operatorname{tr}(\mathrm{id}_V) \in k$ (where $d = \dim_k V$).

### 3.3 Generators and Relations for the $(1+1)$-Dimensional Cobordism Category $2\mathsf{Cob}$

*Reference*: J. Kock, *Frobenius Algebras and 2D Topological Quantum Field Theories* (Cambridge University Press).

Before studying $(1+1)$-dimensional TQFTs (symmetric monoidal functors $F : 2\mathsf{Cob} \to \mathsf{Vect}_k$), we give a complete presentation of the $2$-dimensional oriented cobordism category $2\mathsf{Cob}$ (also denoted $\mathsf{Cob}(2)$ or $(1+1)\mathsf{Cob}$) by generators and relations.

Since every closed oriented $1$-manifold is a finite disjoint union of circles $S^1$, the objects of $2\mathsf{Cob}$ are simply

$$\operatorname{Ob}(2\mathsf{Cob}) = \left\{\, \coprod_{m} S^1 \;\middle|\; m \in \mathbb{N} \,\right\}.$$

We now describe the generators and relations for morphisms (compact oriented surfaces bounding two collections of circles).

#### 3.3.1 Six Elementary Generators and Morse Theory

Every morphism in $2\mathsf{Cob}$ is generated under gluing composition (horizontal concatenation) and disjoint union (vertical stacking) by the following **six elementary morphisms**:

![](assets/posts/low-dim-topology/fig_017.svg)

**Remark**

Note that the sixth generator, the **twist** (or swap), is purely a symmetric permutation rather than a $3$-dimensional braiding: composing it with itself yields the identity ($\tau^2 = \mathrm{id}$), with no linking or knotting.

From the viewpoint of **Morse theory**, it is clear why these six generators suffice: choose a generic smooth height function $h : M \to [0,1]$ on a compact oriented cobordism $M$ (having only non-degenerate critical points with distinct critical values). Over any regular interval containing no critical values, the topology of the level sets does not change, yielding cylinders and permutations of boundary components (twists). As $h$ passes a critical point, the local cobordism takes one of three elementary handle shapes according to the Morse index: a saddle of index $1$ corresponds to a pair of pants or copants (depending on whether two circles merge or one splits), a local maximum of index $2$ corresponds to a cap, and a local minimum of index $0$ corresponds to a cup:

![](assets/posts/low-dim-topology/fig_018.svg)

#### 3.3.2 Basic Relations

The six elementary generators satisfy the following relations (together with their horizontal reflections / duals):

0. **Locality** (interchange law): two local morphisms acting on disjoint circle components can slide past one another along the time direction:

   ![](assets/posts/low-dim-topology/fig_019.svg)
1. **Identity**: gluing a cylinder ($\mathrm{id}_{S^1}$) onto any boundary component of a cobordism leaves the morphism unchanged.
2. **Unit and counit relations (sewing a disk)**: sealing one leg of a pair of pants with a cup (disk) yields the identity cylinder; symmetrically, capping one outgoing leg of a copants yields the identity cylinder:

   ![](assets/posts/low-dim-topology/fig_020.svg)
3. **Associativity and coassociativity**:

   ![](assets/posts/low-dim-topology/fig_021.svg)

   (Horizontal reflection gives coassociativity of the copants.)
4. **Commutativity and cocommutativity**:

   ![](assets/posts/low-dim-topology/fig_022.svg)

   (Horizontal reflection gives cocommutativity of the copants.)
5. **Frobenius relation** ($\star$): alternating a copants and a pair of pants along two channels is equivalent to merging first and then splitting:

   ![](assets/posts/low-dim-topology/fig_023.svg)
6. **Twist relations**: the twist satisfies the symmetric group relations ($\tau^2 = \mathrm{id}$ and the three-strand Yang–Baxter swap relation) and commutes naturally with all other generators.

These basic relations also imply further useful identities, such as the **induced zig-zag relation**:

![](assets/posts/low-dim-topology/fig_024.svg)

#### 3.3.3 Normal Form Theorem for 2D Cobordisms

**Theorem (Normal Form of 2D Cobordisms)**

In accordance with the classification of compact oriented surfaces, every connected morphism in $2\mathsf{Cob}$ with $m$ incoming circles, $n$ outgoing circles, and genus $g$ (excluding the standalone sphere/cup/cap cases) is equivalent via the basic relations above, up to permutations of boundary circles, to the following normal form: on the left, pairs of pants merge all $m$ inputs into a single circle; in the middle, $g$ handles (each a copants followed by a pair of pants) are chained in series; on the right, copants split the single circle into the $n$ outputs.

![](assets/posts/low-dim-topology/fig_025.svg)

**Proof.**

We reduce an arbitrary connected cobordism $M$ to normal form in three steps:

**Step 1 (Counting elementary pieces)**: Among the six generators, cylinders and twists have Euler characteristic $0$ and do not alter the number of circles; only cups, pairs of pants, copants, and caps change the circle count and Euler characteristic. Because gluing takes place along $S^1$ with $\chi(S^1) = 0$, inclusion–exclusion gives $\chi(M_1 \cup_{S^1} M_2) = \chi(M_1) + \chi(M_2) - \chi(S^1) = \chi(M_1) + \chi(M_2)$, so Euler characteristic is strictly additive. Denote the counts of the four pieces by $p, a, b, q$:

![](assets/posts/low-dim-topology/fig_026.svg)

Sweeping from left to right, each cup and copants increases the circle count by $1$, while each cap and pair of pants decreases it by $1$; hence the net change in circle count is

$$(p + b) - (q + a) = n - m.$$

On the other hand, a genus-$g$ surface with $m+n$ boundary components has $\chi(M) = 2 - 2g - (m+n)$, so additivity of $\chi$ gives

$$p + q - a - b = 2 - 2g - m - n.$$

Adding the two equations gives $2p - 2a = 2 - 2g - 2m$, and subtracting the first from the second gives $2q - 2b = 2 - 2g - 2n$; solving yields

$$a = m + g - 1 + p, \qquad b = n + g - 1 + q.$$

(Note that the extra $p$ pairs of pants and $q$ copants are precisely what is needed to cancel the $p$ cups and $q$ caps in the next step.)

**Step 2 (Sliding pants leftward and copants rightward)**: Using the basic relations, push every pair of pants ($m$) as far to the left as possible and every copants ($\Delta$) as far to the right as possible. Tracking a pair of pants sliding leftward, five cases may occur:

1. it meets another pair of pants: stop (associativity arranges all leftmost pants into a standard merger);
2. it meets both legs of a copants: stop, as the two merge to form a single handle (genus);
3. it meets one leg of a copants: apply the Frobenius relation to slide the pair of pants past the copants (each move strictly reduces the number of copants to the left of pants, so the process cannot cycle);
4. it meets a cup (unit): cancel via the “sewing a disk” relation to an identity cylinder (symmetrically, a copants moving rightward cancels against a cap);
5. it meets a twist: absorb the twist by commutativity.

Since $M$ is connected and not a closed $2$-sphere (for $m=n=g=0$, $M \cong S^2$ is simply a cup glued to a cap), the outgoing circle of any cup cannot go directly to an output boundary or a cap; it must eventually encounter a pair of pants and cancel. Likewise all $q$ caps cancel against $q$ copants. The procedure terminates in finitely many steps, leaving $m-1$ pairs of pants on the far left, $g$ pairs of (copants followed by pants) forming $g$ handles in the middle, and $n-1$ copants on the far right.

**Step 3 (Eliminating twists)**: Any remaining twists can be pushed to the left and right ends and absorbed into boundary permutations, yielding the normal form.

∎

### 3.4 Equivalence of $(1+1)$-Dimensional TQFTs and Commutative Frobenius Algebras

#### 3.4.1 Inducing a Commutative Frobenius Algebra from a $(1+1)$D TQFT

Consider a $(1+1)$-dimensional TQFT functor $F : 2\mathsf{Cob} \to \mathsf{Vect}_k$.

**On objects**: Write $A := F(S^1)$ for the image of a single circle. Since every object of $2\mathsf{Cob}$ is a disjoint union $\coprod_m S^1$, the monoidal axiom immediately forces

$$F\left(\coprod_{m} S^1\right) = A^{\otimes m}.$$

**On morphisms:**

1. Evaluating $F$ on the six elementary generators yields six linear maps on $A$:

   $$\begin{alignedat}{2}
   &\text{(1) unit (cup): } i : k \to A, &\quad& \text{(4) comultiplication: } \Delta : A \to A \otimes A, \\
   &\text{(2) counit (cap): } \varepsilon : A \to k, && \text{(5) swap: } \tau : A^{\otimes 2} \to A^{\otimes 2},\; a\otimes b \mapsto b\otimes a, \\
   &\text{(3) multiplication: } m : A \otimes A \to A, && \text{(6) identity: } \mathrm{id}_A : A \to A.
   \end{alignedat}$$
2. The geometric relations of $2\mathsf{Cob}$ translate via functoriality into algebraic axioms on $A$:

   - **Associativity**: the diagram below commutes, so $(ab)c = a(bc)$ for all $a, b, c \in A$:

      ![](assets/posts/low-dim-topology/fig_027.svg)
   - **Commutativity**: $F(\tau)(a \otimes b) = b \otimes a$ and $m \circ F(\tau) = m$ yield $ab = ba$ for all $a, b \in A$.
   - **Unit**: sewing a cup onto a pair of pants gives $m \circ (i \otimes \mathrm{id}_A) = \mathrm{id}_A$:

      $$k \otimes A \xrightarrow{\;i \otimes \mathrm{id}_A\;} A \otimes A \xrightarrow{\;m\;} A.$$

      Evaluating on $1 \otimes a$ yields $i(1) \cdot a = a$ for all $a \in A$; symmetrically (or by commutativity), $m \circ (\mathrm{id}_A \otimes i) = \mathrm{id}_A$ gives $a \cdot i(1) = a$, so $i(1)$ is the multiplicative identity.

Thus $(A, m, i)$ is a **unital commutative $k$-algebra**. Completely symmetrically, applying horizontal reflection to the copants and cap relations shows that $(A, \Delta, \varepsilon)$ is a **counital cocommutative $k$-coalgebra**, satisfying

$$(\Delta \otimes \mathrm{id}_A) \circ \Delta = (\mathrm{id}_A \otimes \Delta) \circ \Delta, \qquad
\tau \circ \Delta = \Delta, \qquad
(\varepsilon \otimes \mathrm{id}_A) \circ \Delta = \mathrm{id}_A = (\mathrm{id}_A \otimes \varepsilon) \circ \Delta,$$

and the multiplication $m$ and comultiplication $\Delta$ are linked by the **Frobenius relation**:

$$(\mathrm{id}_A \otimes m) \circ (\Delta \otimes \mathrm{id}_A) = \Delta \circ m = (m \otimes \mathrm{id}_A) \circ (\mathrm{id}_A \otimes \Delta).$$

#### 3.4.2 Two Equivalent Definitions of Frobenius Algebras and Examples

We now present two equivalent purely algebraic definitions of a **Frobenius algebra**.

**Definition (Frobenius algebra — functional form)**

A **Frobenius algebra** is a finite-dimensional unital associative $k$-algebra $A$ equipped with a linear functional (the Frobenius form or counit) $\varepsilon : A \to k$ such that $\ker \varepsilon$ contains no nontrivial left ideal of $A$.

**Definition (Frobenius algebra — pairing form)**

Equivalently, a **Frobenius algebra** is a finite-dimensional unital associative $k$-algebra $A$ equipped with a non-degenerate bilinear pairing $\beta : A \otimes A \to k$ that is associative (invariant):

$$\beta(xy, z) = \beta(x, yz) \qquad (\forall x, y, z \in A).$$

**Proposition (Equivalence of the Two Definitions)**

Let $A$ be a finite-dimensional unital associative algebra over a field $k$. The functional and pairing definitions of a Frobenius algebra are equivalent under the correspondence

$$\beta(x, y) := \varepsilon(xy) \quad (\text{i.e., } \beta = \varepsilon \circ m)
\qquad\Longleftrightarrow\qquad
\varepsilon(x) := \beta(x, 1).$$

**Proof.**

(*Functional $\Rightarrow$ Pairing*.) Given $\varepsilon : A \to k$ whose kernel contains no nonzero left ideal, define $\beta(x, y) := \varepsilon(xy)$. Clearly $\beta$ is bilinear, and associativity of $A$ immediately yields

$$\beta(xy, z) = \varepsilon\bigl((xy)z\bigr) = \varepsilon\bigl(x(yz)\bigr) = \beta(x, yz).$$

To check non-degeneracy, consider the right radical $R := \{y \in A \mid \beta(x, y) = 0,\; \forall x \in A\}$. For any $y \in R$ and $a \in A$, associativity of $\beta$ gives

$$\beta(x, ay) = \beta(xa, y) = 0 \qquad (\forall x \in A),$$

so $ay \in R$, showing that $R$ is a left ideal of $A$. Moreover, taking $x = 1$ gives $\varepsilon(y) = \beta(1, y) = 0$, so $R \subseteq \ker \varepsilon$. By hypothesis $R = \{0\}$, meaning the linear map $A \to A^*,\; y \mapsto \beta(-, y)$ is injective. Since $A$ is finite-dimensional, it is an isomorphism, so $\beta$ is non-degenerate.

(*Pairing $\Rightarrow$ Functional*.) Conversely, given an associative non-degenerate pairing $\beta : A \otimes A \to k$, set $\varepsilon(x) := \beta(x, 1)$, so that $\beta(x, y) = \beta(xy, 1) = \varepsilon(xy)$. Let $I \subseteq \ker \varepsilon$ be any left ideal and take $y \in I$. For every $x \in A$, we have $xy \in I \subseteq \ker \varepsilon$, whence

$$\beta(x, y) = \varepsilon(xy) = 0 \qquad (\forall x \in A).$$

Non-degeneracy of $\beta$ forces $y = 0$, so $I = \{0\}$.

∎

**Example (Classical Examples of Frobenius Algebras)**

The following are key examples of Frobenius algebras appearing across algebra and low-dimensional topology:

1. **Matrix algebras**: Let $A = \operatorname{Mat}_n(k)$ be the (non-commutative) algebra of $n \times n$ matrices over $k$. Taking the trace $\varepsilon = \operatorname{tr} : A \to k$ gives the bilinear pairing

   $$\beta : A \otimes A \longrightarrow k, \qquad (X, Y) \longmapsto \operatorname{tr}(XY).$$

   If $X = (x_{ij}) \neq 0$, picking an entry $x_{ij} \neq 0$ and the matrix unit $E_{ji}$ yields $\beta(X, E_{ji}) = \operatorname{tr}(X E_{ji}) = x_{ij} \neq 0$, so $\beta$ is non-degenerate; associativity $\beta(XY, Z) = \operatorname{tr}(XYZ) = \beta(X, YZ)$ is immediate.
2. **Cohomology rings of closed manifolds**: For a closed oriented $n$-manifold $M$, its cohomology ring

   $$A = H^*(M; k) = \bigoplus_{j=0}^n H^j(M; k)$$

   forms a graded Frobenius algebra (strictly commutative upon restricting to the even part $H^{\mathrm{even}}(M; k)$). Multiplication is the cup product

   $$\cup : H^p(M) \otimes H^q(M) \longrightarrow H^{p+q}(M),$$

   and the bilinear pairing is integration against the fundamental class:

   $$\beta(\alpha, \gamma) = \int_M \alpha \cup \gamma,$$

   whose non-degeneracy is guaranteed precisely by **Poincaré duality**.
3. **Cohomology of the $2$-sphere ($\star$)**: Setting $M = S^2$ gives the two-dimensional commutative Frobenius algebra

   $$A = H^*(S^2; k) \cong k[x]/(x^2),$$

   with counit $\varepsilon : A \to k$ defined by

   $$\varepsilon(1) = 0, \qquad \varepsilon(x) = 1.$$

   This algebra plays the central role in constructing Khovanov homology in Chapter 4.
4. **Truncated polynomial algebras**: More generally, $A = k[x]/(x^n)$ equipped with $\varepsilon(x^{n-1}) = 1$ and $\varepsilon(x^j) = 0$ for $0 \le j \le n-2$ is a commutative Frobenius algebra: for any nonzero $f(x) = a_r x^r + \dots + a_{n-1} x^{n-1}$ ($a_r \neq 0$), taking $g(x) = x^{n-1-r}$ gives $\beta(f, g) = \varepsilon(a_r x^{n-1}) = a_r \neq 0$, proving non-degeneracy.

**Remark (Note on 3D Chern–Simons Theory)**

Moving up one dimension, Chern–Simons theory defines a $(2+1)$-dimensional TQFT via $3$-dimensional path integrals. Restricting to a $2$-dimensional boundary surface $\Sigma$ produces a state space $\mathcal{H}(\Sigma)$ encoding skein relations for knot invariants, and corresponds on the boundary to a $2$-dimensional conformal field theory (2D CFT) governed by an affine Lie algebra.

#### 3.4.3 Dijkgraaf's Classification Theorem and Construction of the Comultiplication

**Theorem (Dijkgraaf)**

There is a bijection between isomorphism classes of $(1+1)$-dimensional TQFTs over a field $k$ (e.g., $\mathbb{C}$) and isomorphism classes of commutative Frobenius algebras over $k$:

$$\{\,(1+1)\text{-dimensional TQFTs } F\,\}\big/{\sim} \;\longleftrightarrow\; \{\,\text{commutative Frobenius algebras } A\,\}.$$

We have already extracted a commutative Frobenius algebra $(A, m, i, \Delta, \varepsilon)$ from any $(1+1)$-dimensional TQFT. We now carry out the converse construction: starting solely from a commutative Frobenius algebra $(A, m, i, \beta)$ (with non-degenerate pairing $\beta = \varepsilon \circ m$), we reconstruct the comultiplication $\Delta$ and verify all coalgebra axioms together with the Frobenius relation.

Diagrammatically, the pairing $\beta = \varepsilon \circ m$ is obtained by capping the outgoing end of a pair of pants (a right-bending U-tube):

![](assets/posts/low-dim-topology/fig_028.svg)

Since $A$ is commutative, $\beta(x, y) = \varepsilon(xy) = \varepsilon(yx) = \beta(y, x)$ is symmetric and non-degenerate, so $A$ admits dual bases $\{v_i\}_{i=1}^n$ and $\{w_j\}_{j=1}^n$ satisfying $\beta(v_i, w_j) = \delta_{ij}$. Define the **copairing** $\alpha : k \to A \otimes A$ by

$$\alpha(1) := \sum_{i=1}^n v_i \otimes w_i.$$

Diagrammatically, $\alpha$ is represented by a left-bending U-tube, bi-adjoint to $\beta$ via two snake identities:

![](assets/posts/low-dim-topology/fig_029.svg)

Both snake identities are verified directly: expanding any $x \in A$ in the bases $\{w_j\}$ and $\{v_j\}$ respectively, $\beta(v_i, w_j) = \delta_{ij}$ and symmetry of $\beta$ give $x = \sum_{i=1}^n \beta(x, v_i)\, w_i$ and $x = \sum_{i=1}^n \beta(w_i, x)\, v_i$, whence

$$\begin{aligned}
(\beta \otimes \mathrm{id}_A)\circ(\mathrm{id}_A \otimes \alpha)(x)
&= \sum_{i=1}^n \beta(x, v_i)\, w_i = x, \\
(\mathrm{id}_A \otimes \beta)\circ(\alpha \otimes \mathrm{id}_A)(x)
&= \sum_{i=1}^n \beta(w_i, x)\, v_i = x.
\end{aligned}$$

Notice also that for every $x \in A$, $(\mathrm{id}_A \otimes \beta)(\tau(\alpha(1)) \otimes x) = \sum_{i=1}^n \beta(v_i, x)\, w_i = x = (\mathrm{id}_A \otimes \beta)(\alpha(1) \otimes x)$; by non-degeneracy of $\beta$, $\alpha(1)$ is symmetric: $\sum_{i=1}^n w_i \otimes v_i = \sum_{i=1}^n v_i \otimes w_i$.

Using $m$ and $\alpha$, we now define the comultiplication $\Delta := (m \otimes \mathrm{id}_A) \circ (\mathrm{id}_A \otimes \alpha) : A \to A \otimes A$, explicitly $\Delta(x) = \sum_{i=1}^n (x v_i) \otimes w_i$:

![](assets/posts/low-dim-topology/fig_030.svg)

We verify that $(A, \Delta, \varepsilon)$ satisfies all coalgebra axioms and the Frobenius relation. First observe that $\Delta$ admits an equivalent symmetric expression:

$$\Delta(x) = \sum_{i=1}^n (x v_i) \otimes w_i = \sum_{i=1}^n v_i \otimes (w_i x) = (\mathrm{id}_A \otimes m) \circ (\alpha \otimes \mathrm{id}_A)(x).$$

Indeed, pairing the first tensor factor with any $y \in A$ via $\beta(y, -)$ and applying associativity of $\beta$ together with the first snake identity gives, on the two sides,

$$\begin{aligned}
\sum_{i=1}^n \beta(y, x v_i)\, w_i &= \sum_{i=1}^n \beta(yx, v_i)\, w_i = yx, \\
\sum_{i=1}^n \beta(y, v_i)\, (w_i x) &= \left(\sum_{i=1}^n \beta(y, v_i)\, w_i\right) x = yx;
\end{aligned}$$

by non-degeneracy of $\beta$, the two tensors coincide in $A \otimes A$. From this symmetric formula, every axiom follows immediately:

- **Counitality**: Since $\varepsilon(x v_i) = \beta(x, v_i)$ and $\varepsilon(w_i x) = \beta(w_i, x)$,

   $$(\varepsilon \otimes \mathrm{id}_A)\Delta(x) = \sum_{i=1}^n \beta(x, v_i)\, w_i = x, \qquad
   (\mathrm{id}_A \otimes \varepsilon)\Delta(x) = \sum_{i=1}^n \beta(w_i, x)\, v_i = x.$$
- **Cocommutativity**: By symmetry $\sum_i w_i \otimes v_i = \sum_i v_i \otimes w_i$ and commutativity of $A$,

   $$\tau\bigl(\Delta(x)\bigr) = \sum_{i=1}^n w_i \otimes (x v_i) = \sum_{i=1}^n v_i \otimes (w_i x) = \Delta(x).$$
- **Frobenius relation**: By associativity of multiplication, for all $x, y \in A$,

   $$\begin{aligned}
   (\mathrm{id}_A \otimes m)\bigl(\Delta(x) \otimes y\bigr) &= \sum_{i=1}^n v_i \otimes (w_i x) y = \sum_{i=1}^n v_i \otimes w_i (xy) = \Delta(xy), \\
   (m \otimes \mathrm{id}_A)\bigl(x \otimes \Delta(y)\bigr) &= \sum_{i=1}^n x(y v_i) \otimes w_i = \sum_{i=1}^n (xy) v_i \otimes w_i = \Delta(xy).
   \end{aligned}$$
- **Coassociativity**: Alternating between the two symmetric forms of $\Delta$,

   $$\begin{aligned}
   (\Delta \otimes \mathrm{id}_A)\Delta(x)
   &= \sum_{i=1}^n \Delta(x v_i) \otimes w_i
   = \sum_{i,j=1}^n v_j \otimes (w_j x v_i) \otimes w_i \\
   &= \sum_{j=1}^n v_j \otimes \Delta(w_j x)
   = (\mathrm{id}_A \otimes \Delta)\Delta(x).
   \end{aligned}$$

In particular, the proof of the Frobenius relation $(\mathrm{id}_A \otimes m) \circ (\Delta \otimes \mathrm{id}_A) = \Delta \circ m$ is transparently illustrated by cobordisms: replace $\Delta$ on the left with its symmetric definition $(\mathrm{id}_A \otimes m) \circ (\alpha \otimes \mathrm{id}_A)$, reassociate the two pairs of pants, and recognize $\Delta$ again on the right:

![](assets/posts/low-dim-topology/fig_031.svg)

**Remark (Tensor–$\operatorname{Hom}$ Adjunction)**

The bi-adjointness of pairing and copairing reflects the classical tensor–$\operatorname{Hom}$ adjunction in linear algebra:

$$\operatorname{Hom}\bigl(V,\, \operatorname{Hom}(W, U)\bigr) \cong \operatorname{Hom}(W \otimes V,\, U),$$

meaning that $W \otimes -$ is left adjoint to $\operatorname{Hom}(W, -)$.

**Example (Explicit Frobenius Structure on $A = k[x]/(x^2)$)**

Consider the two-dimensional commutative algebra $A = k[x]/(x^2) = \langle 1, x \rangle_k$ with multiplication $1\cdot 1 = 1$, $1\cdot x = x\cdot 1 = x$, $x^2 = 0$, unit $i : k \to A$ ($1 \mapsto 1$), and counit $\varepsilon : A \to k$ ($\varepsilon(1) = 0$, $\varepsilon(x) = 1$). Then:

1. The bilinear pairing $\beta = \varepsilon \circ m : A \otimes A \to k$ acts on basis tensors by

   $$1 \otimes 1 \longmapsto 0, \qquad 1 \otimes x \longmapsto 1, \qquad x \otimes 1 \longmapsto 1, \qquad x \otimes x \longmapsto 0.$$
2. The dual basis of $\{1, x\}$ with respect to $\beta$ is $\{x, 1\}$, so the copairing $\alpha : k \to A \otimes A$ is

   $$\alpha(1) = 1 \otimes x + x \otimes 1.$$
3. Substituting into $\Delta = (m \otimes \mathrm{id}_A) \circ (\mathrm{id}_A \otimes \alpha)$ yields the comultiplication $\Delta : A \to A \otimes A$:

   $$\begin{aligned}
   \Delta(1) &= (m \otimes \mathrm{id})\bigl(1 \otimes (1 \otimes x + x \otimes 1)\bigr) = 1 \otimes x + x \otimes 1, \\
   \Delta(x) &= (m \otimes \mathrm{id})\bigl(x \otimes (1 \otimes x + x \otimes 1)\bigr) = x \otimes x + x^2 \otimes 1 = x \otimes x.
   \end{aligned}$$
4. One checks counitality and coassociativity directly: $(\varepsilon \otimes \mathrm{id})\Delta(1) = \varepsilon(1)x + \varepsilon(x)1 = 1$, $(\varepsilon \otimes \mathrm{id})\Delta(x) = \varepsilon(x)x = x$, and

   $$(\Delta \otimes \mathrm{id})\Delta(1) = 1 \otimes x \otimes x + x \otimes 1 \otimes x + x \otimes x \otimes 1 = (\mathrm{id} \otimes \Delta)\Delta(1),$$

   while $(\Delta \otimes \mathrm{id})\Delta(x) = x \otimes x \otimes x = (\mathrm{id} \otimes \Delta)\Delta(x)$.

## Chapter 4: Khovanov Homology and Categorification

### 4.1 The Tangle Category $3\mathsf{Cob}(D^2)$ and the Idea of Categorification

In Chapter 3 we saw that $(1+1)$-dimensional TQFTs correspond bijectively to commutative Frobenius algebras, and in particular we worked out the explicit Frobenius structure on the cohomology ring $A = k[x]/(x^2)$ of $S^2$. In this chapter we combine that algebraic structure with the Kauffman state sum from Chapter 2 to construct **Khovanov homology**, a categorification of the Jones polynomial via chain complexes.

#### 4.1.1 The Tangle Category and the Functorial View of Link Invariants

To place link invariants inside the functorial framework of TQFT, we first examine a localized $3$-dimensional cobordism category—the **tangle category** $3\mathsf{Cob}(D^2)$ (denoted $\mathsf{Tan}$):

- **Objects**: configurations $(D^2, n)$ of $n$ signed points in the $2$-disk $D^2$;
- **Morphisms**: **tangles** $(D^2 \times [0,1], T)$ smoothly embedded in the cylinder $D^2 \times [0,1]$ satisfying $T \cap (D^2 \times \{0\}) = \{n\}$ and $T \cap (D^2 \times \{1\}) = \{m\}$. In particular, closed links are morphisms from the empty configuration to itself:

   $$L \in \operatorname{Hom}_{\mathsf{Tan}}\bigl((D^2, 0),\, (D^2, 0)\bigr).$$

![](assets/posts/low-dim-topology/fig_032.svg)

A central question is: can we construct a functor $F : \mathsf{Tan} \to \mathsf{Vect}_k$ (over $k = \mathbb{C}[q, q^{-1}]$ or $\mathbb{Z}[q, q^{-1}]$) sending $(D^2, n)$ to $V_n = V^{\otimes n}$ (with $V_0 = k$) such that:

- for any closed link $L : (D^2, 0) \to (D^2, 0)$, the linear map $F(L) : k \to k$ satisfies $F(L)(1) = J(L)$;
- for any $(n, n)$-tangle $T : (D^2, n) \to (D^2, n)$, the (quantum) trace of the operator $F(T) : V_n \to V_n$ yields the invariant of its closure: $\operatorname{tr}(F(T)) \doteq J(\widehat{T})$?

(Chapter 5 gives an explicit construction of this functor using representations of the quantum group $U_q(\mathfrak{sl}_2)$; extending further to a full $3\mathsf{Cob}$ TQFT for arbitrary closed $3$-manifolds requires deeper tools such as conformal field theory and modular tensor categories.)

#### 4.1.2 The Unnormalized Jones Polynomial and the Goal of Categorification

From Chapter 3, $(1+1)$-dimensional TQFTs correspond to commutative Frobenius algebras $A = F(S^1)$. On the knot-polynomial side, it is convenient to work with the **unnormalized (modified) Jones polynomial**:

**Definition (Unnormalized Jones polynomial)**

Define the modified Jones polynomial $K(L) \in \mathbb{Z}[A^2, A^{-2}]$ by

$$K(L) := (-A^2 - A^{-2})\, f[L],$$

so that the $n$-component unlink $\bigcirc^n$ satisfies

$$K(\bigcirc^n) = (-A^2 - A^{-2})^n.$$

Under the change of variables $q \leftrightarrow -A^2$ (or grading variable $A^2 \leftrightarrow q$), the expression $K(\bigcirc^n)$ takes the exact form of the **graded ($q$-)dimension** of an $n$-fold tensor product: for a $\mathbb{Z}$-graded vector space $A = \bigoplus_{i \in \mathbb{Z}} A^i$, define

$$\dim_q A := \sum_{i \in \mathbb{Z}} (\dim A^i)\, q^i.$$

Endowing $A = k[x]/(x^2)$ with the grading $\deg(1) = +1$, $\deg(x) = -1$ gives precisely

$$\dim_q A = q + q^{-1}, \qquad \dim_q(A^{\otimes n}) = (q + q^{-1})^n.$$

**The core problem of categorification**: Can we use the $(1+1)$-dimensional TQFT associated with the Frobenius algebra $A$ to construct a restricted $(3+1)$-dimensional TQFT functor

$$\operatorname{Kh} : \mathsf{Links} \longrightarrow \mathsf{Vect}_k,$$

where $\mathsf{Links}$ has objects $(S^3, L)$ (links in $S^3$) and morphisms smoothly embedded cobordisms $\Sigma \subset S^3 \times [0,1]$ between two links $L$ and $L'$:

![](assets/posts/low-dim-topology/fig_033.svg)

assigning linear maps $\operatorname{Kh}(\Sigma) : \operatorname{Kh}(L) \to \operatorname{Kh}(L')$ such that:

1. on unlinks, $\operatorname{Kh}(\bigcirc^n) := A^{\otimes n}$;
2. for any link $L$, the graded Euler characteristic recovers the unnormalized Jones polynomial: $\chi_q(\operatorname{Kh}(L)) \doteq K(L)$?

#### 4.1.3 From Minus Signs to Chain Complexes: Inspiration from Homological Algebra

To extend $\operatorname{Kh}$ from unlinks $\bigcirc^n$ to general links $L$, examine the rewritten Kauffman relation:

$$\bigl\langle \,\mathsf{X}_{/}\, \bigr\rangle = \bigl\langle \,\asymp\, \bigr\rangle - q\,\bigl\langle \,\mathord{)(}\, \bigr\rangle.$$

Here lies the essential obstacle: the **minus sign “$-$”** cannot be lifted directly to a direct sum of vector spaces. Homological algebra provides the canonical mechanism for lifting alternating sums to vector spaces—**chain complexes** and their homology.

**Example (Chain Complexes of a Cube and an Interval)**

Consider the surface of a cube $X$ (topologically $S^2$), whose Euler characteristic is

$$\chi(X) = V - E + F = 8 - 12 + 6 = 2.$$

We lift this alternating sum to vector spaces by letting $C_0(X), C_1(X), C_2(X)$ be spanned by the $8$ vertices, $12$ edges, and $6$ faces, linked by boundary maps:

$$C_2(X) \xrightarrow{\;\partial_2\;} C_1(X) \xrightarrow{\;\partial_1\;} C_0(X).$$

![](assets/posts/low-dim-topology/fig_034.svg)

For the directed interval $I$ ($C_1(I) = k\langle e\rangle \xrightarrow{\partial_1} C_0(I) = k\langle v_0, v_1\rangle$ with $\partial_1(e) = v_1 - v_0$), its zeroth and first homology groups are

$$H_0(I) := \operatorname{Coker} \partial_1 = C_0(I)/\operatorname{Im} \partial_1 = k\langle v_0, v_1\rangle / \langle v_1 - v_0\rangle \cong k, \qquad
H_1(I) := \ker \partial_1 = 0,$$

since $\partial_1(ce) = c(v_1 - v_0) = 0 \iff c = 0$. Clearly $\dim H_0(I) - \dim H_1(I) = 1 - 0 = 1 = \chi(I)$.

For an oriented face $f$, we immediately check

$$\partial_1\bigl(\partial_2(f)\bigr)
= \partial_1(e_1 + e_2 + e_3 + e_4)
= (v_2 - v_1) + (v_3 - v_2) + (v_4 - v_3) + (v_1 - v_4) = 0,$$

verifying the chain complex axiom $\partial^2 = 0$ (dually, $d^2 = 0$ for cochain complexes). In general, for any finite-dimensional chain complex $\{C_i(X), \partial_i\}$ with homology $H_i(X) = \ker \partial_i / \operatorname{Im} \partial_{i+1}$, the rank–nullity theorem gives, for each $i$,

$$\dim C_i(X) = \dim \ker \partial_i + \dim \operatorname{Im} \partial_i, \qquad
\dim H_i(X) = \dim \ker \partial_i - \dim \operatorname{Im} \partial_{i+1}.$$

Taking the alternating sum telescopes the adjacent terms $\dim \operatorname{Im} \partial_i$, proving that the Euler characteristic of homology equals that of the chain spaces:

$$\chi\bigl(C_\bullet(X)\bigr) := \sum_i (-1)^i \dim C_i(X) = \sum_i (-1)^i \dim H_i(X).$$

This identity is the algebraic cornerstone of categorification: after lifting an alternating polynomial to a chain complex, passing to homology strips away diagram-dependent redundancies while preserving the Euler characteristic.

### 4.2 Construction of Khovanov Homology

Combining chain complexes with the $2$-dimensional Frobenius algebra $A = k[x]/(x^2)$ ($\dim_q A = q + q^{-1}$), the construction of Khovanov homology proceeds in three steps:

1. **Step 1 (Unlinks)**: Set $\operatorname{Kh}(\bigcirc^n) := A^{\otimes n}$.
2. **Step 2 (Single crossings and general link complexes)**: At a single crossing, connect its two smoothings by a $2$-dimensional saddle cobordism ($m$ or $\Delta$) to form a two-term complex:

   $$\operatorname{Kh}\bigl(\,\mathsf{X}_{/}\,\bigr) \;:=\; \Bigl(\,\operatorname{Kh}\bigl(\,\asymp\,\bigr) \longrightarrow \operatorname{Kh}\bigl(\,\mathord{)(}\,\bigr)\,\Bigr).$$
3. **Step 3 (Invariance and decategorification)**: Verify $\partial^2 = 0$, prove invariance of the homology $H_*(C_\bullet(L))$ under $\mathrm{R1}, \mathrm{R2}, \mathrm{R3}$, and check that its graded Euler characteristic satisfies $\chi_q(H_*(L)) \doteq J(L)$.

**Example (Two Single-Crossing Figure-Eight Diagrams)**

Consider a figure-eight diagram of the unknot with a single crossing. Depending on the crossing sign, the saddle cobordism from the $0$-smoothing to the $1$-smoothing is either a pair of pants (merge, $m : A^{\otimes 2} \to A$) or a copants (split, $\Delta : A \to A^{\otimes 2}$):

![](assets/posts/low-dim-topology/fig_035.svg)

Using the explicit formulas for $m$ and $\Delta$ on $A = k[x]/(x^2)$, we compute the homology of both complexes directly:

- In **Ex 1**, $m(1\otimes 1) = 1$, $m(1\otimes x) = m(x\otimes 1) = x$, and $m(x\otimes x) = 0$, so $m$ is surjective ($\operatorname{Coker} m = 0$) and $\ker m = \langle 1\otimes x - x\otimes 1,\; x\otimes x \rangle \cong k^2$;
- In **Ex 2**, $\Delta(1) = 1\otimes x + x\otimes 1$ and $\Delta(x) = x\otimes x$ are linearly independent, so $\Delta$ is injective ($\ker \Delta = 0$) and $\operatorname{Coker} \Delta = A^{\otimes 2}/\langle 1\otimes x + x\otimes 1,\; x\otimes x \rangle \cong k^2$.

In either case, the homology collapses to a two-dimensional vector space isomorphic to $A = \operatorname{Kh}(\bigcirc)$, previewing $\mathrm{R1}$ invariance below.

**Example (Khovanov Complex of the Hopf Link)**

Labeling the two crossings of the Hopf link by $1$ and $2$ yields $2^2 = 4$ planar smoothings $L_{00}, L_{01}, L_{10}, L_{11}$:

![](assets/posts/low-dim-topology/fig_036.svg)

Its geometric diamond of smoothings and the resulting algebraic complex (with a minus sign placed on one edge so that the diamond anti-commutes and $d^2 = 0$) are:

![](assets/posts/low-dim-topology/fig_037.svg)

In the algebraic complex on the right, $d_1(d_0(v)) = m(\Delta(v)) + (-m)(\Delta(v)) = 0$ for every $v \in A$, so $d^2 = 0$ holds (note that $m(\Delta(1)) = 2x \neq 0$, so without the minus sign the composite would fail to vanish).

**General construction (the $n$-crossing cube of resolutions)**: Let $L$ be a link diagram with $n$ crossings labeled $1, 2, \dots, n$. Each binary string $\varepsilon = (\varepsilon_1, \dots, \varepsilon_n) \in \{0, 1\}^n$ defines a completely smoothed planar diagram $L_\varepsilon = \bigcirc^{k(\varepsilon)}$, giving $2^n$ resolutions situated at the vertices of the $n$-dimensional cube $\{0, 1\}^n$. Define the complex $(C_\bullet(L), \partial_\bullet)$ (written cohomologically as $C^i(L) = \bigoplus_{|\varepsilon|=i} \operatorname{Kh}(L_\varepsilon)$, where $|\varepsilon| = \sum_j \varepsilon_j$, or homologously as $C_i(L) := \bigoplus_{|\varepsilon|=-i} \operatorname{Kh}(L_\varepsilon)$):

$$C_i(L) := \bigoplus_{|\varepsilon| = -i} \operatorname{Kh}(L_\varepsilon).$$

The differential $\partial$ is built from the directed edges of the cube: each edge connects a pair of vertices $\varepsilon \to \varepsilon'$ differing at a single coordinate $r$ where $\varepsilon_r = 0$ flips to $\varepsilon'_r = 1$ ($|\varepsilon'| = |\varepsilon| + 1$). Let $d_{\varepsilon \to \varepsilon'}$ denote the unsigned saddle map ($m$ or $\Delta$, accompanied by the appropriate $q$-degree shift) and multiply it by the standard sign

$$\sigma(\varepsilon \to \varepsilon') := (-1)^{\sum_{j < r} \varepsilon_j}.$$

To verify $\partial^2 = 0$, observe that in the expansion of $\partial^2$, any pair of vertices differing in two coordinates $r < s$ is joined by exactly two paths forming a $2$-dimensional face of the cube. Geometrically, these two paths apply saddle cobordisms at the two crossings in opposite orders; by locality, associativity, coassociativity, and the Frobenius relation in $2\mathsf{Cob}$, the two unsigned composite maps agree (each unsigned face commutes). Meanwhile, the product of signs along the path flipping $r$ then $s$ is $(-1)^{\sum_{j<r}\varepsilon_j} \cdot (-1)^{(\sum_{j<s}\varepsilon_j) + 1}$, whereas flipping $s$ then $r$ yields $(-1)^{\sum_{j<s}\varepsilon_j} \cdot (-1)^{\sum_{j<r}\varepsilon_j}$, differing by $-1$. Thus every $2$-face anti-commutes, forcing $\partial^2 = 0$.

![](assets/posts/low-dim-topology/fig_038.svg)

**Strategy for verifying Reidemeister invariance**:

- **$\mathrm{R1}$ invariance**: Suppose a link diagram has a local kink attached to a tangle $T$. Resolving the kink's crossing yields the mapping cone complex $\operatorname{Kh}(\bigcirc \sqcup T) \xrightarrow{\;m\;} \operatorname{Kh}(T)$, i.e., $\operatorname{Kh}(T) \otimes A \xrightarrow{\;m\;} \operatorname{Kh}(T)$ (the opposite curl yields the dual map $\Delta : \operatorname{Kh}(T) \to \operatorname{Kh}(T) \otimes A$). Decomposing $A = k\langle 1 \rangle \oplus k\langle x \rangle$ gives $\operatorname{Kh}(T) \otimes A = (\operatorname{Kh}(T)\otimes 1) \oplus (\operatorname{Kh}(T)\otimes x)$. Because the internal differential $d_T \otimes \mathrm{id}_A$ preserves the label $1$ on the extra circle and $m$ restricts to the identity isomorphism $v \otimes 1 \mapsto v$ on $\operatorname{Kh}(T) \otimes 1$,

   $$C_{\mathrm{sub}} := \bigl(\operatorname{Kh}(T)\otimes 1 \xrightarrow{\;\sim\;} \operatorname{Kh}(T)\bigr)$$

   forms an acyclic subcomplex (its homology vanishes identically). By the long exact sequence in homology, the homology of the total complex is isomorphic to that of the quotient complex $\bigl(\operatorname{Kh}(T)\otimes x \to 0\bigr) \cong \operatorname{Kh}(T)$ (up to a grading shift). Symmetrically, for $\Delta : \operatorname{Kh}(T) \to \operatorname{Kh}(T) \otimes A$, since $\Delta(v) \equiv v \otimes x \pmod{\operatorname{Kh}(T)\otimes 1}$, the quotient of the cone by the subcomplex $\operatorname{Kh}(T)\otimes 1$ is the acyclic cone $\bigl(\operatorname{Kh}(T) \xrightarrow{\;\sim\;} \operatorname{Kh}(T)\otimes x\bigr)$, so the homology is again isomorphic to $\operatorname{Kh}(T)\otimes 1 \cong \operatorname{Kh}(T)$:

   ![](assets/posts/low-dim-topology/fig_039.svg)
- **$\mathrm{R3}$ invariance**: Expanding the $2^3 = 8$ local resolutions of the three-crossing tangle $\sigma_1 \sigma_2 \sigma_1$ on the left of $\mathrm{R3}$ (and similarly $\sigma_2 \sigma_1 \sigma_2$ on the right), the terms carrying a free closed circle cancel via mapping-cone elimination, leaving chain-homotopy equivalent complexes on both sides:

   ![](assets/posts/low-dim-topology/fig_040.svg)

The resulting bigraded homology group is called the **Khovanov homology** of the link $L \subset S^3$, denoted $\operatorname{Kh}(L)$.

### 4.3 Significance, Computations, and Applications of Khovanov Homology

#### 4.3.1 Importance and Functoriality of Khovanov Homology

Khovanov homology plays a central role in low-dimensional topology and mathematical physics for several reasons:

1. **Combinatorial and algorithmic computability**: its definition rests entirely on a finite cube of resolutions of a link diagram, making it purely combinatorial and directly computable.
2. **Strictly stronger than the Jones polynomial**: there exist non-isotopic links $L, L'$ with identical Jones polynomials ($J(L) = J(L')$) whose Khovanov homologies are non-isomorphic ($\operatorname{Kh}(L) \not\cong \operatorname{Kh}(L')$).
3. **Detection of the unknot**:

**Theorem (Kronheimer–Mrowka)**

   For any knot $K \subset S^3$, if $\operatorname{Kh}(K) \cong \operatorname{Kh}(\bigcirc)$, then $K$ is isotopic to the unknot $\bigcirc$.

   (The original proof relied on $4$-dimensional gauge theory; whether the Jones polynomial itself detects the unknot, i.e., $J(K) = J(\bigcirc) \overset{?}{\implies} K = \bigcirc$, remains a famous open problem.)
4. **Applications to $4$-dimensional smooth topology**: Rasmussen used Khovanov homology to give a purely combinatorial proof of the **Milnor conjecture** (originally proved by Kronheimer–Mrowka via gauge theory).
5. **Functoriality**: $\operatorname{Kh}$ is functorial (up to an overall sign $\pm 1$) with respect to smoothly embedded link cobordisms $\Sigma \subset S^3 \times [0,1]$:

   ![](assets/posts/low-dim-topology/fig_041.svg)

   **Construction of $\operatorname{Kh}(\Sigma)$ (up to $\pm 1$)**: Decompose a smooth cobordism $\Sigma$ into elementary Morse movies (birth/death of circles, Reidemeister moves, and saddle moves). Locally, a saddle move has the form $\asymp \to \mathord{)(}$ (or its reverse), inducing vertexwise maps $\operatorname{Kh}(\Sigma)_0, \operatorname{Kh}(\Sigma)_1$ on the cubes of resolutions that form commuting squares (hence a chain map):

   ![](assets/posts/low-dim-topology/fig_042.svg)
6. **Research frontiers**: Khovanov homology initiated the broad program of **categorification of quantum groups**; moreover, extending $\operatorname{Kh}$ from links in $S^3$ to a full $(3+1)$-dimensional TQFT for general $4$-manifolds (motivated by gauge theory and physics) remains a major open direction.

#### 4.3.2 Worked Example: Khovanov Homology of the Right-Handed Trefoil

**Example (Right-handed trefoil $K = T_{2,3}$)**

Represent the right-handed trefoil $K$ as the closure of a $2$-strand braid, label its three crossings $1, 2, 3$ from top to bottom, and adopt the convention that the $0$-resolution is $\mathord{)(}$ and the $1$-resolution is $\asymp$:

![](assets/posts/low-dim-topology/fig_043.svg)

Counting circles at each vertex: taking vertical smoothings at all three crossings in $L_{000}$ produces two closed vertical loops ($2$ circles); switching any single crossing to a horizontal smoothing merges them ($1$ circle in each of $L_{100}, L_{010}, L_{001}$); switching two crossings creates an inner loop between them together with an outer loop ($2$ circles in each of $L_{110}, L_{101}, L_{011}$); switching all three yields $3$ circles (label the three circles in $L_{111}$ cyclically as $c_1, c_2, c_3$ so that crossing $1$ connects $c_1, c_2$, crossing $2$ connects $c_2, c_3$, and crossing $3$ connects $c_3, c_1$). Over $\mathbb{Z}$ (with $A = \mathbb{Z}[x]/(x^2)$), this yields the cochain complex:

![](assets/posts/low-dim-topology/fig_044.svg)

Using the standard cube sign assignment $\sigma(\varepsilon \to \varepsilon') = (-1)^{\sum_{j<r}\varepsilon_j}$, we compute the first two cohomology groups explicitly:

- $d_0(v) = \bigl(m(v),\, m(v),\, m(v)\bigr)$. Writing $v = a(1\otimes 1) + b(1\otimes x) + c(x\otimes 1) + d(x\otimes x) \in A^{\otimes 2}$, we have $m(v) = a\cdot 1 + (b+c)x$, which vanishes if and only if $a = 0$ and $b = -c$. Hence

   $$H^0 = \ker d_0 = \ker m = \langle 1 \otimes x - x \otimes 1,\; x \otimes x \rangle_{\mathbb{Z}} \cong \mathbb{Z}^2.$$
- Ordering $C^1 = L_{100} \oplus L_{010} \oplus L_{001}$ and $C^2 = L_{110} \oplus L_{101} \oplus L_{011}$, the edge signs give

   $$d_1(v_1, v_2, v_3) = \bigl(\Delta(v_2) - \Delta(v_1),\; \Delta(v_3) - \Delta(v_1),\; \Delta(v_3) - \Delta(v_2)\bigr).$$

   Clearly $d_1(d_0(v)) = (\Delta m(v) - \Delta m(v),\; \Delta m(v) - \Delta m(v),\; \Delta m(v) - \Delta m(v)) = 0$. Moreover,

   $$\ker d_1 = \{(v_1, v_2, v_3) \in A^{\oplus 3} \mid \Delta(v_1) = \Delta(v_2) = \Delta(v_3)\}.$$

   Since $\Delta(1) = 1\otimes x + x\otimes 1$ and $\Delta(x) = x\otimes x$ are linearly independent in $A^{\otimes 2}$, $\Delta$ is injective, so $\ker d_1 = \{(v, v, v) \mid v \in A\}$. Because $m : A^{\otimes 2} \to A$ is surjective ($m(1\otimes 1) = 1$, $m(1\otimes x) = x$), we have $\operatorname{Im} d_0 = \{(v, v, v) \mid v \in A\} = \ker d_1$, and thus

   $$H^1 = \ker d_1 / \operatorname{Im} d_0 = 0.$$

**Claim**

Computing the higher cohomology groups over $\mathbb{Z}$ reveals a $2$-torsion summand $\mathbb{Z}/2\mathbb{Z}$:

$$H^2 \cong \mathbb{Z}, \qquad H^3 \cong \mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}.$$

**Proof.**

In $d_2 : L_{110} \oplus L_{101} \oplus L_{011} \to L_{111} = A^{\otimes 3}$, the three edge signs are $\sigma(110 \to 111) = +1$, $\sigma(101 \to 111) = -1$, and $\sigma(011 \to 111) = +1$. Geometrically, $110 \to 111$ splits the merged circle $c_1 \# c_3$ into slots $1, 3$ (leaving $c_2$ untouched), $101 \to 111$ splits $c_2 \# c_3$ into slots $2, 3$ (leaving $c_1$), and $011 \to 111$ splits $c_1 \# c_2$ into slots $1, 2$ (leaving $c_3$).

Notice that both $\Delta(1) = 1\otimes x + x\otimes 1$ and $\Delta(x) = x\otimes x$ increase the number of $x$-factors in every tensor monomial by exactly $1$. Letting $C^p_{[k]}$ denote the free $\mathbb{Z}$-submodule of $C^p$ spanned by pure tensor basis elements containing exactly $k$ copies of $x$, the tail $C^1 \xrightarrow{d_1} C^2 \xrightarrow{d_2} C^3$ splits into four completely independent subcomplexes:

1. **Strand $0$ ($0 \to C^3_{[0]}$)**: $C^3_{[0]} = \mathbb{Z}\langle 1\otimes 1\otimes 1\rangle$ lies outside $\operatorname{Im} d_2$, contributing $0$ to $H^2$ and $\mathbb{Z}$ to $H^3$.
2. **Strand $1$ ($0 \to C^2_{[0]} \xrightarrow{d_2} C^3_{[1]}$)**: $C^2_{[0]} \cong \mathbb{Z}^3$ has basis $\{e_{110}, e_{101}, e_{011}\}$ (each being $1\otimes 1$ on its summand), and $C^3_{[1]} \cong \mathbb{Z}^3$ has basis $\{x\otimes 1\otimes 1,\; 1\otimes x\otimes 1,\; 1\otimes 1\otimes x\}$. Applying $d_2$ directly yields

   $$\begin{aligned}
   d_2(e_{110}) &= x\otimes 1\otimes 1 + 1\otimes 1\otimes x, \\
   d_2(e_{101}) &= -(1\otimes x\otimes 1 + 1\otimes 1\otimes x), \\
   d_2(e_{011}) &= x\otimes 1\otimes 1 + 1\otimes x\otimes 1.
   \end{aligned}$$

   The corresponding matrix $\begin{pmatrix} 1 & 0 & 1 \\ 0 & -1 & 1 \\ 1 & -1 & 0 \end{pmatrix}$ has determinant $2$ and upper-right $2\times 2$ minor $1$. Hence $d_2|_{C^2_{[0]}}$ is injective (contributing $0$ to $H^2$), and its image is precisely the even-sum sublattice $\{(a, b, c) \in \mathbb{Z}^3 \mid a + b + c \equiv 0 \pmod 2\}$ (for instance, $d_2(e_{110}) + d_2(e_{101}) + d_2(e_{011}) = 2(x\otimes 1\otimes 1)$), contributing $\mathbb{Z}^3 / \operatorname{Im} d_2 \cong \mathbb{Z}/2\mathbb{Z}$ to $H^3$.
3. **Strand $2$ ($C^1_{[0]} \xrightarrow{d_1} C^2_{[1]} \xrightarrow{d_2} C^3_{[2]}$)**: In each summand $s \in \{110, 101, 011\}$, let $X_s$ denote the basis vector putting $x$ on the circle that splits under $d_2$ and $1$ on the other circle, and let $Y_s$ denote the opposite assignment. Computing $d_2$ on the six basis vectors of $C^2_{[1]}$ gives

   $$\begin{alignedat}{2}
   d_2(X_{110}) &= x\otimes 1\otimes x, &\qquad d_2(Y_{110}) &= x\otimes x\otimes 1 + 1\otimes x\otimes x, \\
   d_2(X_{101}) &= -1\otimes x\otimes x, &\qquad d_2(Y_{101}) &= -(x\otimes x\otimes 1 + x\otimes 1\otimes x), \\
   d_2(X_{011}) &= x\otimes x\otimes 1, &\qquad d_2(Y_{011}) &= x\otimes 1\otimes x + 1\otimes x\otimes x.
   \end{alignedat}$$

   The left column alone shows $d_2|_{C^2_{[1]}}$ is surjective onto $C^3_{[2]}$ (contributing $0$ to $H^3$). For any $\sum_s (a_s X_s + b_s Y_s) \in C^2_{[1]}$, the equation $d_2 = 0$ uniquely determines

   $$a_{110} = b_{101} - b_{011}, \qquad
   a_{101} = b_{110} + b_{011}, \qquad
   a_{011} = b_{101} - b_{110},$$

   so $\ker(d_2|_{C^2_{[1]}}) \cong \mathbb{Z}^3$, parameterized by $(b_{110}, b_{101}, b_{011})$. Since $\Delta(1) = X_s + Y_s$, the image of $C^1_{[0]}$ under $d_1$ corresponds in these coordinates to $\langle (-1,-1,0),\, (1,0,-1),\, (0,1,1)\rangle_{\mathbb{Z}} = \{(b_1, b_2, b_3) \in \mathbb{Z}^3 \mid b_1 - b_2 + b_3 = 0\}$, which is the kernel of the surjection $(b_1, b_2, b_3) \mapsto b_1 - b_2 + b_3$. Thus this strand contributes $\mathbb{Z}^3 / \operatorname{Im} d_1 \cong \mathbb{Z}$ to $H^2$.
4. **Strand $3$ ($C^1_{[1]} \xrightarrow{d_1} C^2_{[2]} \xrightarrow{d_2} C^3_{[3]}$)**: $C^2_{[2]} \cong \mathbb{Z}^3$ is spanned by $x\otimes x$ in each summand, and $d_2(c_1, c_2, c_3) = (c_1 - c_2 + c_3)\, x\otimes x\otimes x$ maps surjectively onto $C^3_{[3]} = \mathbb{Z}\langle x\otimes x\otimes x\rangle$ (contributing $0$ to $H^3$). Its kernel $\{(c_1, c_2, c_3) \mid c_1 - c_2 + c_3 = 0\}$ equals $\operatorname{Im}(d_1|_{C^1_{[1]}}) = \langle (-1,-1,0),\, (1,0,-1),\, (0,1,1)\rangle_{\mathbb{Z}}$, contributing $0$ to $H^2$ as well.

Summing the four strands gives $H^2 \cong \mathbb{Z}$ and $H^3 \cong \mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$.

∎

#### 4.3.3 Application: Rasmussen's Proof of the Milnor Conjecture

For coprime positive integers $p, q$, the **torus knot** $T_{p,q}$ is the simple closed curve on a standardly embedded $2$-torus $T^2 \subset S^3$ wrapping $p$ times longitudinally and $q$ times meridionally.

For any smooth knot $K \subset S^3 = \partial B^4$, its **slice genus** (or $4$-ball genus) is the minimal genus of a compact connected oriented surface $\Sigma$ smoothly embedded in $B^4$ with boundary $K$:

$$g_4(K) := \min\bigl\{\, g(\Sigma) \;\big|\; (\Sigma, \partial\Sigma) \subset (B^4, S^3) \text{ smoothly embedded},\; \partial\Sigma = \Sigma \cap \partial B^4 = K \,\bigr\}.$$

![](assets/posts/low-dim-topology/fig_045.svg)

**Theorem (Milnor Conjecture / Rasmussen's Theorem)**

For any $(p, q)$-torus knot $T_{p,q}$, the slice genus is

$$g_4(T_{p,q}) = \frac{(p - 1)(q - 1)}{2}.$$

**Example**

For the trefoil knot $K = T_{2,3}$, gluing two disks along three half-twisted bands constructs an oriented Seifert surface $\Sigma$ with boundary $T_{2,3}$. Since attaching each band adds a $1$-handle, its Euler characteristic is $\chi(\Sigma) = 2 - 3 = -1$; with one boundary component, $\chi(\Sigma) = 2 - 2g(\Sigma) - 1$ gives $g(\Sigma) = 1$. Pushing the interior of $\Sigma$ slightly into $B^4$ yields the upper bound $g_4(T_{2,3}) \le 1$ (in general, the standard $p$-braid Seifert surface of $T_{p,q}$ consists of $p$ disks and $q(p-1)$ half-twisted bands, giving $\chi = p - q(p-1) = 2 - 2g - 1$ and hence $g = \frac{(p-1)(q-1)}{2}$):

![](assets/posts/low-dim-topology/fig_046.svg)

**Sketch of proof.**

The upper bound $g_4(T_{p,q}) \le \frac{(p-1)(q-1)}{2}$ follows directly from the standard Seifert surface of $T_{p,q}$. The subtlety lies in establishing the lower bound: view any smoothly embedded surface $(\Sigma, \partial\Sigma) \subset (B^4, S^3)$ as a cobordism $\Sigma : \varnothing \to K$ from the empty link to $K$. Passing to the **Lee deformation** of Khovanov homology, the induced map

$$\operatorname{Kh}_{\mathrm{Lee}}(\Sigma) : \operatorname{Kh}_{\mathrm{Lee}}(\varnothing) \longrightarrow \operatorname{Kh}_{\mathrm{Lee}}(K)$$

respects a filtration grading controlled by the genus $g(\Sigma)$. This yields an inequality relating Rasmussen's $s$-invariant to $g_4(K)$, which forces the sharp lower bound $g_4(T_{p,q}) \ge \frac{(p-1)(q-1)}{2}$.

∎

## Chapter 5: The Quantum Group $U_q(\mathfrak{sl}_2)$

### 5.1 The Lie Algebra $\mathfrak{sl}_2(\mathbb{C})$ and Its Finite-Dimensional Representations

In Section 4.1 of Chapter 4, we asked whether one can start from the tangle category $\mathsf{Tan}$ and use representation theory to construct a functor $F : \mathsf{Tan} \to \mathsf{Vect}_k$ that naturally recovers the Jones polynomial. This chapter provides the complete algebraic answer to this question: we first develop the diagrammatic calculus for finite-dimensional representations of the classical Lie algebra $\mathfrak{sl}_2(\mathbb{C})$, then quantize it to the quantum group $U_q(\mathfrak{sl}_2)$, and finally reconstruct the Kauffman crossing operator via the universal $R$-matrix.

**Definition (The Lie Algebra $\mathfrak{sl}_2(\mathbb{C})$ and Its Universal Enveloping Algebra $U(\mathfrak{sl}_2)$)**

1. The **Lie algebra $\mathfrak{sl}_2(\mathbb{C})$** consists of all traceless $2 \times 2$ complex matrices, with basis

   $$H = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \qquad
   E = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad
   F = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix},$$

   equipped with the matrix commutator (Lie bracket) $[X, Y] = XY - YX$. Direct $2\times 2$ matrix multiplication yields the fundamental commutation relations:

   $$\begin{aligned}
   [H, E] &= \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} - \begin{pmatrix} 0 & -1 \\ 0 & 0 \end{pmatrix} = 2E, \qquad
   [H, F] = \begin{pmatrix} 0 & 0 \\ -1 & 0 \end{pmatrix} - \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix} = -2F, \\
   [E, F] &= \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} - \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} = H.
   \end{aligned}$$
2. The **universal enveloping algebra** $U(\mathfrak{sl}_2)$ of $\mathfrak{sl}_2(\mathbb{C})$ is the unital associative algebra generated by $E, F, H$ subject to these relations:

   $$U(\mathfrak{sl}_2) := \langle E, F, H \mid HE - EH = 2E,\; HF - FH = -2F,\; EF - FE = H \rangle.$$

**Fact**

Lie algebra representations of $\mathfrak{sl}_2(\mathbb{C})$ correspond bijectively to modules over the associative algebra $U(\mathfrak{sl}_2)$.

**Example (Basic Representations of $\mathfrak{sl}_2(\mathbb{C})$)**

1. **Trivial representation**: the one-dimensional space $V_0 = \mathbb{C} = \langle v \rangle$ with $E v = F v = H v = 0$.
2. **Natural (vector) representation**: the two-dimensional space $V_1 = \mathbb{C}^2 = \langle v_{-1}, v_{+1} \rangle$, where $v_{+1} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ and $v_{-1} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, with left matrix multiplication given by

   $$\begin{aligned}
   E v_{-1} &= v_{+1}, & E v_{+1} &= 0, & H v_{+1} &= v_{+1}, \\
   F v_{+1} &= v_{-1}, & F v_{-1} &= 0, & H v_{-1} &= -v_{-1}.
   \end{aligned}$$

   ![](assets/posts/low-dim-topology/fig_047.svg)
3. **Adjoint representation**: the three-dimensional space $V_2 = \mathfrak{sl}_2(\mathbb{C})$, with action given by the Lie bracket:

   $$\mathfrak{sl}_2 \times \mathfrak{sl}_2 \longrightarrow \mathfrak{sl}_2, \qquad (X, Y) \longmapsto [X, Y].$$

   Choosing the weight basis $v_{-2} = F$, $v_0 = H$, $v_2 = E$, the commutation relations immediately give $[H, F] = -2F,\; [H, H] = 0,\; [H, E] = 2E$ (so the weights are $-2, 0, +2$), while the raising and lowering operators act by $[E, F] = H,\; [E, H] = -2E,\; [E, E] = 0$ and $[F, E] = -H,\; [F, H] = 2F,\; [F, F] = 0$. Its weight diagram is:

   ![](assets/posts/low-dim-topology/fig_048.svg)

**Theorem (Classification of Finite-Dimensional Representations of $\mathfrak{sl}_2(\mathbb{C})$)**

For every integer $n \ge 0$, there exists a unique irreducible $(n+1)$-dimensional representation $V_n$ of $\mathfrak{sl}_2(\mathbb{C})$ up to isomorphism. Moreover, every finite-dimensional representation of $\mathfrak{sl}_2(\mathbb{C})$ decomposes completely into a direct sum of irreducible representations $V_n$.

The irreducible representation $V_n$ decomposes into $H$-eigenspaces (weight spaces):

$$V_n = \bigoplus_{\substack{k = -n \\ k \equiv n \pmod 2}}^{n} V_n(k), \qquad V_n(k) := \{ v \in V_n \mid H v = k v \},$$

represented diagrammatically as:

![](assets/posts/low-dim-topology/fig_049.svg)

### 5.2 Monoidal Structure and Graphical Calculus for $\mathfrak{sl}_2\text{-}\mathsf{Mod}$

References: V. G. Drinfeld (ICM 1986); I. Frenkel – M. Khovanov, *Canonical bases in tensor products and graphical calculus for $U_q(\mathfrak{sl}_2)$*.

Our goal is to understand the monoidal category $\mathfrak{sl}_2\text{-}\mathsf{Mod}$ of finite-dimensional representations of $\mathfrak{sl}_2$ **diagrammatically**:

- **Objects**: finite-dimensional representations $V$ of $\mathfrak{sl}_2$;
- **Morphisms**: spaces of $\mathfrak{sl}_2$-module homomorphisms

   $$\operatorname{Hom}_{\mathfrak{sl}_2}(V, W) = \{ f : V \to W \mid f(g v) = g \cdot f(v),\; \forall v \in V,\; \forall g \in \mathfrak{sl}_2 \}.$$

By **Schur's lemma**, the morphism spaces between irreducible representations are remarkably simple:

$$\operatorname{Hom}_{\mathfrak{sl}_2}(V_i, V_j) =
\begin{cases}
\mathbb{C}, & i = j, \\
0,  & i \neq j.
\end{cases}$$

#### 5.2.1 Tensor Decomposition and Diagrammatics of $\operatorname{End}_{\mathfrak{sl}_2}(V_1^{\otimes 2})$

$\mathfrak{sl}_2\text{-}\mathsf{Mod}$ is a **monoidal category**: for any $V, W \in \mathfrak{sl}_2\text{-}\mathsf{Mod}$, the complex tensor product $V \otimes_{\mathbb{C}} W$ is again an $\mathfrak{sl}_2$-module via the Leibniz rule:

$$X(v \otimes w) := X v \otimes w + v \otimes X w \qquad (\forall X \in \mathfrak{sl}_2).$$

One readily checks that this action preserves all Lie bracket relations, because the cross terms cancel in pairs upon taking the commutator: for any $X, Y \in \mathfrak{sl}_2$,

$$\begin{aligned}
(XY - YX)(v \otimes w)
&= \bigl(XY v \otimes w + Y v \otimes X w + X v \otimes Y w + v \otimes XY w\bigr) \\
&\quad - \bigl(YX v \otimes w + X v \otimes Y w + Y v \otimes X w + v \otimes YX w\bigr) \\
&= [X, Y] v \otimes w + v \otimes [X, Y] w = [X, Y](v \otimes w).
\end{aligned}$$

In particular, setting $(X, Y) = (E, F), (H, E), (H, F)$ shows that $[E, F] = H$, $[H, E] = 2E$, and $[H, F] = -2F$ all hold on $V \otimes W$.

**Example (Decomposition of $V_1^{\otimes 2}$)**

Consider the four-dimensional tensor product $V_1^{\otimes 2} = \langle v_{-1}\otimes v_{-1},\; v_{-1}\otimes v_1,\; v_1\otimes v_{-1},\; v_1\otimes v_1 \rangle$. Starting from the lowest-weight vector $v_{-1}\otimes v_{-1}$ (of $H$-weight $(-1) + (-1) = -2$) and repeatedly applying the raising operator $E$, we obtain

$$\begin{aligned}
E(v_{-1}\otimes v_{-1}) &= E v_{-1}\otimes v_{-1} + v_{-1}\otimes E v_{-1} = v_1\otimes v_{-1} + v_{-1}\otimes v_1, \\
E(v_1\otimes v_{-1} + v_{-1}\otimes v_1) &= 0 + v_1\otimes v_1 + v_1\otimes v_1 + 0 = 2\, v_1\otimes v_1, \qquad
E(v_1\otimes v_1) = 0,
\end{aligned}$$

which spans a three-dimensional irreducible symmetric subspace isomorphic to $V_2$. Taking the linearly independent antisymmetric vector $w_0 := v_{-1}\otimes v_1 - v_1\otimes v_{-1}$ in the $0$-weight space, direct computation gives

$$H w_0 = 0, \qquad
E w_0 = v_1\otimes v_1 - v_1\otimes v_1 = 0, \qquad
F w_0 = v_{-1}\otimes v_{-1} - v_{-1}\otimes v_{-1} = 0,$$

so $\mathbb{C} w_0$ forms a one-dimensional trivial subrepresentation $V_0$. The weight diagrams of the two summands are:

![](assets/posts/low-dim-topology/fig_050.svg)

This yields the Clebsch–Gordan decomposition

$$V_1^{\otimes 2} \cong V_0 \oplus V_2.$$

Since $V_0$ is a direct summand of $V_1^{\otimes 2}$, there is a pair of nonzero $\mathfrak{sl}_2$-module homomorphisms

$$\delta : V_0 \longrightarrow V_1 \otimes V_1, \qquad \varepsilon : V_1 \otimes V_1 \longrightarrow V_0.$$

We depict them as planar topological diagrams read from bottom to top (writing $V := V_1$):

![](assets/posts/low-dim-topology/fig_051.svg)

One checks directly that both $\delta$ and $\varepsilon$ are $\mathfrak{sl}_2$-module homomorphisms: we already saw above that $\delta(1) = -w_0$ is annihilated by $H, E, F$, so $\delta$ intertwines the $\mathfrak{sl}_2$-action; for $\varepsilon$, it vanishes on the weight-$\pm 2$ basis vectors $v_{\pm 1}\otimes v_{\pm 1}$ while $H(v_{\pm 1}\otimes v_{\mp 1}) = 0$ on the $0$-weight space, so $\varepsilon$ commutes with $H$, and moreover $E(v_{-1}\otimes v_{-1}) = v_1\otimes v_{-1} + v_{-1}\otimes v_1 \overset{\;\varepsilon\;}{\longmapsto} -1 + 1 = 0$ and $F(v_1\otimes v_1) = v_{-1}\otimes v_1 + v_1\otimes v_{-1} \overset{\;\varepsilon\;}{\longmapsto} 1 - 1 = 0$ (all other basis vectors are sent into $\ker \varepsilon$ by $E$ and $F$), so $\varepsilon$ commutes with $\mathfrak{sl}_2$ as well.

A closed circle therefore corresponds to the composition $V_0 \xrightarrow{\;\delta\;} V_1 \otimes V_1 \xrightarrow{\;\varepsilon\;} V_0$, whose value is

![](assets/posts/low-dim-topology/fig_052.svg)

In the endomorphism algebra $\operatorname{End}_{\mathfrak{sl}_2}(V^{\otimes 2}) = \operatorname{Hom}_{\mathfrak{sl}_2}(V^{\otimes 2}, V^{\otimes 2})$, we have three natural operators:

- the **permutation (swap) operator** $P : V \otimes V \to V \otimes V$, $v \otimes w \mapsto w \otimes v$, depicted as $\mathsf{X}$;
- the **cup–cap composition** $\delta \circ \varepsilon : V \otimes V \xrightarrow{\;\varepsilon\;} V_0 \xrightarrow{\;\delta\;} V \otimes V$, depicted as $\asymp$;
- the **identity operator** $\mathrm{id} : V \otimes V \to V \otimes V$, depicted as $\Vert$.

**Proposition (Diagrammatic Relations in $\operatorname{End}_{\mathfrak{sl}_2}(V^{\otimes 2})$ and Bi-Adjointness)**

1. The three operators satisfy the linear relation

   $$\mathsf{X} \;=\; \Vert \;+\; \asymp.$$
2. $\dim_{\mathbb{C}} \operatorname{End}_{\mathfrak{sl}_2}(V^{\otimes 2}) = 2$ (since $V^{\otimes 2} \cong V_0 \oplus V_2$ and Schur's lemma give $\dim \operatorname{End}(V_0 \oplus V_2) = 1 + 1 = 2$), with basis $\{\Vert,\, \asymp\}$.
3. $\varepsilon$ and $\delta$ are mutually bi-adjoint, satisfying the snake identities

   $$\mathsf{S}_L \;=\; \vert \;=\; \mathsf{S}_R,$$

   meaning that both compositions

   $$V \xrightarrow{\;\mathrm{id} \otimes \delta\;} V \otimes V \otimes V \xrightarrow{\;\varepsilon \otimes \mathrm{id}\;} V
   \qquad\text{and}\qquad
   V \xrightarrow{\;\delta \otimes \mathrm{id}\;} V \otimes V \otimes V \xrightarrow{\;\mathrm{id} \otimes \varepsilon\;} V$$

   are equal to $\mathrm{id}_V$.

**Proof.**

1. We check $(\mathrm{id} + \delta\circ\varepsilon)(u) = P(u)$ directly on the basis $\{v_1\otimes v_1,\, v_{-1}\otimes v_{-1},\, v_1\otimes v_{-1},\, v_{-1}\otimes v_1\}$. On $v_1\otimes v_1$ and $v_{-1}\otimes v_{-1}$, $\varepsilon$ evaluates to $0$ and both sides fix the vector. On $v_1\otimes v_{-1}$ and $v_{-1}\otimes v_1$, we compute

   $$\begin{aligned}
   (\mathrm{id} + \delta\circ\varepsilon)(v_1\otimes v_{-1})
   &= v_1\otimes v_{-1} + \delta(-1) \\
   &= v_1\otimes v_{-1} - (v_1\otimes v_{-1} - v_{-1}\otimes v_1)
   = v_{-1}\otimes v_1 = P(v_1\otimes v_{-1}), \\
   (\mathrm{id} + \delta\circ\varepsilon)(v_{-1}\otimes v_1)
   &= v_{-1}\otimes v_1 + \delta(1) \\
   &= v_{-1}\otimes v_1 + (v_1\otimes v_{-1} - v_{-1}\otimes v_1)
   = v_1\otimes v_{-1} = P(v_{-1}\otimes v_1).
   \end{aligned}$$
2. By $V^{\otimes 2} \cong V_0 \oplus V_2$ and Schur's lemma, $\dim_{\mathbb{C}} \operatorname{End}_{\mathfrak{sl}_2}(V^{\otimes 2}) = 1 + 1 = 2$. If $a\,\mathrm{id} + b\,\delta\circ\varepsilon = 0$, evaluating on $v_1\otimes v_1$ gives $a(v_1\otimes v_1) = 0 \implies a = 0$; evaluating next on $v_{-1}\otimes v_1$ gives $b\,\delta(1) = 0 \implies b = 0$. Hence $\Vert$ and $\asymp$ are linearly independent and form a basis.
3. To verify the two snake identities, we trace the basis vectors $v_1, v_{-1} \in V$. For $(\varepsilon \otimes \mathrm{id}) \circ (\mathrm{id} \otimes \delta)$:

   $$\begin{aligned}
   v_1 &\overset{\;\mathrm{id}\otimes\delta\;}{\longmapsto} v_1\otimes v_1\otimes v_{-1} - v_1\otimes v_{-1}\otimes v_1
   \overset{\;\varepsilon\otimes\mathrm{id}\;}{\longmapsto} 0 - (-1)v_1 = v_1, \\
   v_{-1} &\overset{\;\mathrm{id}\otimes\delta\;}{\longmapsto} v_{-1}\otimes v_1\otimes v_{-1} - v_{-1}\otimes v_{-1}\otimes v_1
   \overset{\;\varepsilon\otimes\mathrm{id}\;}{\longmapsto} (1)v_{-1} - 0 = v_{-1}.
   \end{aligned}$$

   Similarly, for $(\mathrm{id} \otimes \varepsilon) \circ (\delta \otimes \mathrm{id})$:

   $$\begin{aligned}
   v_1 &\overset{\;\delta\otimes\mathrm{id}\;}{\longmapsto} v_1\otimes v_{-1}\otimes v_1 - v_{-1}\otimes v_1\otimes v_1
   \overset{\;\mathrm{id}\otimes\varepsilon\;}{\longmapsto} v_1\cdot 1 - 0 = v_1, \\
   v_{-1} &\overset{\;\delta\otimes\mathrm{id}\;}{\longmapsto} v_1\otimes v_{-1}\otimes v_{-1} - v_{-1}\otimes v_1\otimes v_{-1}
   \overset{\;\mathrm{id}\otimes\varepsilon\;}{\longmapsto} 0 - v_{-1}(-1) = v_{-1}.
   \end{aligned}$$

   Hence both snake identities hold.

∎

#### 5.2.2 Higher Morphism Spaces, Adjunction Isomorphism, and Jones–Wenzl Idempotents

A natural general question now arises: what are the dimension and a basis of the morphism space $\operatorname{Hom}_{\mathfrak{sl}_2}(V^{\otimes n}, V^{\otimes m})$?

**Example (Temperley–Lieb Diagrammatic Basis of $\operatorname{End}_{\mathfrak{sl}_2}(V^{\otimes 3})$)**

Since $V^{\otimes 3} \cong (V_0 \oplus V_2) \otimes V_1 \cong V_1 \oplus V_1 \oplus V_3 = V_1^{\oplus 2} \oplus V_3$, Schur's lemma gives $\dim \operatorname{End}_{\mathfrak{sl}_2}(V^{\otimes 3}) = 2^2 + 1^2 = 5$. A basis is given precisely by the $5$ crossingless planar matching diagrams (the Catalan number $C_3 = 5$):

![](assets/posts/low-dim-topology/fig_053.svg)

Using the snake identities (i.e. self-duality $V^* \cong V$), any input strand can be bent upward into an output strand, giving a canonical adjunction isomorphism

$$\operatorname{Hom}_{\mathfrak{sl}_2}(V \otimes W,\, U) \cong \operatorname{Hom}_{\mathfrak{sl}_2}(W,\, V \otimes U).$$

The diagrammatic proof is immediate: attaching a cup $\delta$ to bend the left input strand $V$ upward gives the map from left to right, attaching a cap $\varepsilon$ to bend the output strand $V$ back downward gives its inverse, and composing the two straightens the kink via the snake identity to recover $f$:

![](assets/posts/low-dim-topology/fig_054.svg)

In particular, $\operatorname{End}_{\mathfrak{sl}_2}(V^{\otimes 3})$ can be identified with the invariant subspace

$$\operatorname{End}_{\mathfrak{sl}_2}(V^{\otimes 3}) \cong \operatorname{Hom}_{\mathfrak{sl}_2}(V^{\otimes 0},\, V^{\otimes 6}) = \operatorname{Inv}(V^{\otimes 6}).$$

**Reading direct-sum decompositions from endomorphism algebras (Karoubi envelope / idempotents)**: If a representation splits as $U = W \oplus X$, then the subrepresentation $W$ corresponds to an idempotent projection $P_W \in \operatorname{End}(U)$ (satisfying $P_W^2 = P_W$ and $\operatorname{Im} P_W = W$), written $W \cong (U, P_W)$.

For example, in $V^{\otimes 2} \cong V_0 \oplus V_2$, we look for the idempotent $P_2 \in \operatorname{End}_{\mathfrak{sl}_2}(V^{\otimes 2})$ with $\operatorname{Im} P_2 = V_2$ (the symmetrizer):

![](assets/posts/low-dim-topology/fig_055.svg)

Using $\bigcirc = -2$, we verify idempotency directly:

$$P_2^2 = \left(\Vert + \frac{1}{2}\,\asymp\right)^2
= \Vert + \asymp + \frac{1}{4}(-2)\,\asymp
= \Vert + \frac{1}{2}\,\asymp = P_2.$$

Checking on the basis of $V^{\otimes 2} = V_2 \oplus V_0$, we see immediately that $P_2 = \frac{1}{2}(\mathrm{id} + P)$ fixes the three symmetric basis vectors $v_1\otimes v_1,\; v_{-1}\otimes v_{-1},\; v_1\otimes v_{-1} + v_{-1}\otimes v_1$ of $V_2$, and sends the generator $\delta(1) = v_1\otimes v_{-1} - v_{-1}\otimes v_1$ of $V_0$ to $\delta(1) + \frac{1}{2}(-2)\delta(1) = 0$. Thus indeed $\operatorname{Im} P_2 = V_2$ and $\ker P_2 = V_0$. (This operator is the famous second Jones–Wenzl idempotent projector.)

### 5.3 The Quantum Group $U_q(\mathfrak{sl}_2)$ and the Braided Structure on Its Representation Category

#### 5.3.1 Motivation for Quantum Deformation and Quantum Integers

We have seen that the monoidal category $\mathfrak{sl}_2\text{-}\mathsf{Mod}$ is generated by the two-dimensional vector representation $V = V_1$, whose planar crossing satisfies the symmetric relation $\mathsf{X} = \Vert + \asymp$ with no distinction between over- and under-crossings. To lift this picture to genuine three-dimensional knots and the Jones polynomial, a natural question arises:

**Core question**: Does there exist an algebraic deformation $A$ of $\mathfrak{sl}_2$ (i.e. of $U(\mathfrak{sl}_2)$) such that $A\text{-}\mathsf{Mod}$ retains a representation theory analogous to $\mathfrak{sl}_2\text{-}\mathsf{Mod}$, while $\operatorname{End}_A(V^{\otimes 2})$ admits braided crossings distinguishing over- and under-strands that satisfy a Kauffman-type skein relation (under an appropriate normalization)

$$\mathsf{X}_{/} \;=\; q\,\Vert + q^{-1}\,\asymp \qquad (\text{degenerating to } \mathsf{X} = \Vert + \asymp \text{ as } q \to 1),$$

and thereby recover the Jones polynomial?

The answer is affirmative: this algebra is the **quantum group** $A = U_q(\mathfrak{sl}_2)$ associated with $\mathfrak{sl}_2$ (discovered independently by Kulish–Reshetikhin and Drinfeld–Jimbo, and systematically developed by Drinfeld in his ICM 1986 address).

We first introduce **quantum integer** notation: for $n \in \mathbb{N}$, define

$$[n] := \frac{q^n - q^{-n}}{q - q^{-1}} = q^{n-1} + q^{n-3} + \dots + q^{1-n}$$

(the second equality follows immediately by summing the geometric series; as $q \to 1$, each of the $n$ terms approaches $1$, recovering the ordinary integer $n$, and $[n]$ is precisely the quantum dimension of the irreducible representation $V_{n-1}$). We further define quantum factorials and quantum binomial coefficients by

$$[n]! := [n][n-1]\cdots[2][1], \qquad
\begin{bmatrix}n\\k\end{bmatrix} := \frac{[n]!}{[k]!\,[n-k]!} \in \mathbb{N}[q, q^{-1}].$$

(In Lusztig's canonical basis, the structure constants $a b = \sum m_{ab}^c\, c$ of $U_q(\mathfrak{sl}_2)$ exhibit a deep positivity property $m_{ab}^c \in \mathbb{N}[q, q^{-1}]$, which is a major clue toward categorification.)

#### 5.3.2 Definition of $U_q(\mathfrak{sl}_2)$ and Its Coproduct

The key step in deforming $U(\mathfrak{sl}_2)$ to $U_q(\mathfrak{sl}_2)$ is to replace $H$ with a group-like element $K$ (formally $K = q^H$): if $v$ is a weight vector with $H v = n v$, then

$$K v = q^n v, \qquad H E v = (n+2) E v \implies K E v = q^{n+2} E v = q^2 E K v, \qquad \frac{K - K^{-1}}{q - q^{-1}}\, v = [n]\, v.$$

![](assets/posts/low-dim-topology/fig_056.svg)

**Definition (The Quantum Group $U_q(\mathfrak{sl}_2)$)**

The **quantum group** $U_q(\mathfrak{sl}_2)$ is the associative algebra over the rational function field $\mathbb{C}(q)$ generated by four elements $E, F, K, K^{-1}$ subject to the relations

$$K K^{-1} = K^{-1} K = 1, \qquad
K E = q^2 E K, \qquad
K F = q^{-2} F K, \qquad
E F - F E = \frac{K - K^{-1}}{q - q^{-1}}.$$

To equip the representation category $U_q(\mathfrak{sl}_2)\text{-}\mathsf{Mod}$ with a tensor product, we need an algebra homomorphism (the **coproduct**)

$$\Delta : U_q(\mathfrak{sl}_2) \longrightarrow U_q(\mathfrak{sl}_2) \otimes U_q(\mathfrak{sl}_2),$$

so that $a \in U_q(\mathfrak{sl}_2)$ acts on a tensor product $V \otimes W$ by $a(v \otimes w) := \Delta(a)(v \otimes w)$. In classical $U(\mathfrak{sl}_2)$, the coproduct is cocommutative: $\Delta(E) = E\otimes 1 + 1\otimes E$. In $U_q(\mathfrak{sl}_2)$, however, preserving the defining relations (which is also the algebraic reason why the square of a braiding is not the identity, $\mathsf{X}_{/}^2 \neq \Vert$) forces the coproduct to be **non-cocommutative**:

$$\Delta(K) = K \otimes K, \qquad
\Delta(E) = E \otimes 1 + K^{-1} \otimes E, \qquad
\Delta(F) = F \otimes K + 1 \otimes F.$$

**Proposition**

The map $\Delta$ defined above preserves the defining relations of $U_q(\mathfrak{sl}_2)$, and is therefore a well-defined algebra homomorphism.

**Proof.**

We check each of the four defining relations of $U_q(\mathfrak{sl}_2)$:

- $\Delta(K)\Delta(K^{-1}) = (K\otimes K)(K^{-1}\otimes K^{-1}) = 1\otimes 1 = \Delta(K^{-1})\Delta(K)$;
- Using $KE = q^2 EK$ and $KF = q^{-2} FK$, direct computation gives

   $$\begin{aligned}
   \Delta(K)\Delta(E) &= (K\otimes K)(E\otimes 1 + K^{-1}\otimes E) = KE\otimes K + 1\otimes KE \\
   &= q^2(EK\otimes K + 1\otimes EK) = q^2\,\Delta(E)\Delta(K), \\
   \Delta(K)\Delta(F) &= (K\otimes K)(F\otimes K + 1\otimes F) = KF\otimes K^2 + K\otimes KF \\
   &= q^{-2}(FK\otimes K^2 + K\otimes FK) = q^{-2}\,\Delta(F)\Delta(K).
   \end{aligned}$$
- Finally, we check the key relation $\Delta(EF - FE) = \Delta\left(\frac{K - K^{-1}}{q - q^{-1}}\right)$:

   $$\begin{aligned}
   \Delta(E)\Delta(F) - \Delta(F)\Delta(E)
   &= (E\otimes 1 + K^{-1}\otimes E)(F\otimes K + 1\otimes F) \\
   &\quad - (F\otimes K + 1\otimes F)(E\otimes 1 + K^{-1}\otimes E) \\
   &= (EF - FE)\otimes K + K^{-1}\otimes(EF - FE) \\
   &\quad + \bigl(K^{-1}F \otimes EK - FK^{-1} \otimes KE\bigr).
   \end{aligned}$$

   From $K F = q^{-2} F K$ we get $K^{-1} F = q^2 F K^{-1}$, and since $K E = q^2 E K$, the cross terms cancel:

   $$K^{-1}F \otimes EK - FK^{-1} \otimes KE = q^2 FK^{-1}\otimes EK - FK^{-1}\otimes q^2 EK = 0.$$

   Therefore,

   $$\begin{aligned}
   \Delta(E)\Delta(F) - \Delta(F)\Delta(E)
   &= \frac{K - K^{-1}}{q - q^{-1}} \otimes K + K^{-1} \otimes \frac{K - K^{-1}}{q - q^{-1}} \\
   &= \frac{K \otimes K - K^{-1}\otimes K^{-1}}{q - q^{-1}}
   = \Delta\left(\frac{K - K^{-1}}{q - q^{-1}}\right).
   \end{aligned}$$

∎

**Remark**

1. As $q \to 1$, we have $K \to 1$, and the quantum group $U_q(\mathfrak{sl}_2)$ degenerates to the classical universal enveloping algebra $U(\mathfrak{sl}_2)$.
2. Because the coproduct $\Delta$ of $U_q(\mathfrak{sl}_2)$ is **not cocommutative**, the ordinary flip map $P : V \otimes W \to W \otimes V$ ($v \otimes w \mapsto w \otimes v$) is **no longer** a $U_q(\mathfrak{sl}_2)$-module homomorphism! For example, applying $P$ and $\Delta(E)$ in both orders to $v_{-1}\otimes v_{-1} \in V_1^{\otimes 2}$ yields

   $$P\bigl(\Delta(E)(v_{-1}\otimes v_{-1})\bigr) = v_{-1}\otimes v_1 + q\, v_1\otimes v_{-1}
   \neq v_1\otimes v_{-1} + q\, v_{-1}\otimes v_1 = \Delta(E)\bigl(P(v_{-1}\otimes v_{-1})\bigr)$$

   whenever $q \neq 1$.
3. For (Type I) finite-dimensional irreducible representations $V_n = \langle v_{-n}, v_{-n+2}, \dots, v_n \rangle$, the categories $U_q(\mathfrak{sl}_2)\text{-}\mathsf{Mod}$ and $\mathfrak{sl}_2\text{-}\mathsf{Mod}$ are equivalent as **additive categories**, but genuinely different as **tensor categories**!

#### 5.3.3 Quantum Cups and Caps, Diagrammatic Crossings, and Verification of $\mathrm{R2}$

Write $V = V_1 = \langle v_{-1}, v_1 \rangle$ for the two-dimensional natural representation, and consider the basic diagrammatic morphisms in $\operatorname{End}_{U_q(\mathfrak{sl}_2)}(V^{\otimes 2})$. Under the non-cocommutative coproduct, the quantum cap $\varepsilon$ and quantum cup $\delta$ are defined by:

![](assets/posts/low-dim-topology/fig_057.svg)

**Proposition**

Both $\varepsilon$ and $\delta$ defined above are $U_q(\mathfrak{sl}_2)$-module homomorphisms, and they satisfy:

1. **Quantum circle value**:

   $$\bigcirc \;=\; \varepsilon \circ \delta \;=\; -(q + q^{-1}) \;=\; -[2].$$
2. **Snake identities**:

   $$\mathsf{S}_L \;=\; \vert \;=\; \mathsf{S}_R.$$

**Proof.**

We first verify that $\varepsilon$ and $\delta$ intertwine $\Delta(K)$, $\Delta(E)$, and $\Delta(F)$. Since $K v_{\pm 1} = q^{\pm 1} v_{\pm 1}$, the operator $\Delta(K) = K \otimes K$ acts on both $v_1\otimes v_{-1}$ and $v_{-1}\otimes v_1$ by $q\cdot q^{-1} = 1$ (matching the trivial representation $V_0 = \mathbb{C}(q)$ where $K \cdot 1 = 1$), while $\varepsilon$ vanishes on $v_{\pm 1}\otimes v_{\pm 1}$; hence $\varepsilon$ and $\delta$ preserve the $K$-action. Next we check $E$ and $F$:

$$\Delta(E)(v_{-1}\otimes v_{-1}) = E v_{-1}\otimes v_{-1} + K^{-1} v_{-1}\otimes E v_{-1} = v_1\otimes v_{-1} + q\, v_{-1}\otimes v_1,$$

applying $\varepsilon$ gives $-q + q \cdot 1 = 0 = E\cdot \varepsilon(v_{-1}\otimes v_{-1})$. Similarly,

$$\Delta(F)(v_1\otimes v_1) = F v_1\otimes K v_1 + v_1\otimes F v_1 = q\, v_{-1}\otimes v_1 + v_1\otimes v_{-1} \overset{\;\varepsilon\;}{\longmapsto} q - q = 0,$$

and all remaining basis vectors are sent into $\ker \varepsilon$ by $\Delta(E)$ and $\Delta(F)$. Thus $\varepsilon$ is a $U_q(\mathfrak{sl}_2)$-module homomorphism. For $\delta(1) = v_1\otimes v_{-1} - q^{-1} v_{-1}\otimes v_1$, direct computation gives

$$\begin{aligned}
\Delta(E)\delta(1) &= (0 + q^{-1} v_1\otimes v_1) - q^{-1}(v_1\otimes v_1 + 0) = 0, \\
\Delta(F)\delta(1) &= (q^{-1} v_{-1}\otimes v_{-1} + 0) - q^{-1}(0 + v_{-1}\otimes v_{-1}) = 0,
\end{aligned}$$

so $\delta$ is also a $U_q(\mathfrak{sl}_2)$-module homomorphism.

Consequently, $\varepsilon(\delta(1)) = \varepsilon(v_1\otimes v_{-1} - q^{-1} v_{-1}\otimes v_1) = -q - q^{-1} = -[2]$. Finally, we check both snake identities on the basis vectors $v_1, v_{-1}$. For $(\varepsilon\otimes\mathrm{id})\circ(\mathrm{id}\otimes\delta)$:

$$\begin{aligned}
v_1 &\overset{\;\mathrm{id}\otimes\delta\;}{\longmapsto} v_1\otimes v_1\otimes v_{-1} - q^{-1} v_1\otimes v_{-1}\otimes v_1
\overset{\;\varepsilon\otimes\mathrm{id}\;}{\longmapsto} 0 - q^{-1}(-q) v_1 = v_1, \\
v_{-1} &\overset{\;\mathrm{id}\otimes\delta\;}{\longmapsto} v_{-1}\otimes v_1\otimes v_{-1} - q^{-1} v_{-1}\otimes v_{-1}\otimes v_1
\overset{\;\varepsilon\otimes\mathrm{id}\;}{\longmapsto} 1\cdot v_{-1} - 0 = v_{-1}.
\end{aligned}$$

For $(\mathrm{id}\otimes\varepsilon)\circ(\delta\otimes\mathrm{id})$:

$$\begin{aligned}
v_1 &\overset{\;\delta\otimes\mathrm{id}\;}{\longmapsto} v_1\otimes v_{-1}\otimes v_1 - q^{-1} v_{-1}\otimes v_1\otimes v_1
\overset{\;\mathrm{id}\otimes\varepsilon\;}{\longmapsto} v_1\cdot 1 - 0 = v_1, \\
v_{-1} &\overset{\;\delta\otimes\mathrm{id}\;}{\longmapsto} v_1\otimes v_{-1}\otimes v_{-1} - q^{-1} v_{-1}\otimes v_1\otimes v_{-1}
\overset{\;\mathrm{id}\otimes\varepsilon\;}{\longmapsto} 0 - q^{-1} v_{-1}(-q) = v_{-1}.
\end{aligned}$$

Hence both snake identities hold.

∎

We can now define a pair of mutually inverse **crossing operators** in $\operatorname{End}_{U_q(\mathfrak{sl}_2)}(V^{\otimes 2})$:

$$\mathsf{X}_{/} \;:=\; q^{-1/2}\,\Vert + q^{1/2}\,\asymp, \qquad
\mathsf{X}_{\backslash}  \;:=\; q^{1/2}\,\Vert + q^{-1/2}\,\asymp.$$

**Example (Direct Verification of the $\mathrm{R2}$ Relation)**

Composing the two opposite crossings vertically, expanding term by term, and simplifying via $\bigcirc = -(q + q^{-1})$ gives

$$\begin{aligned}
\mathsf{R}_2
&= \left(q^{-1/2}\,\Vert + q^{1/2}\,\asymp\right)\left(q^{1/2}\,\Vert + q^{-1/2}\,\asymp\right) \\
&= \Vert + q^{-1}\,\asymp + q\,\asymp + (\asymp \sqcup \bigcirc) \\
&= \Vert + \bigl(q^{-1} + q - (q + q^{-1})\bigr)\,\asymp
= \Vert.
\end{aligned}$$

#### 5.3.4 Quasi-Triangular Structure and the Universal $R$-Matrix

Our final core question is: **how can the braided crossing $\mathsf{X}_{/}$ be defined systematically from pure algebra?**

The answer is to equip $U_q(\mathfrak{sl}_2)\text{-}\mathsf{Mod}$ with a **braided monoidal structure**, meaning a natural family of $U_q(\mathfrak{sl}_2)$-module isomorphisms

$$R_{V,W} : V \otimes W \xrightarrow{\;\sim\;} W \otimes V$$

for every pair of modules $V, W \in U_q(\mathfrak{sl}_2)\text{-}\mathsf{Mod}$. This structure arises from the **quasi-triangular Hopf algebra** structure on $U_q(\mathfrak{sl}_2)$ and its **universal $R$-matrix**.

**Definition (The Universal $R$-Matrix of $U_q(\mathfrak{sl}_2)$)**

In the completed tensor product $\widehat{U_q(\mathfrak{sl}_2)} \otimes \widehat{U_q(\mathfrak{sl}_2)}$, the **universal $R$-matrix** is defined by

$$\mathcal{R} := C\,\Theta \in \widehat{U_q(\mathfrak{sl}_2)} \otimes \widehat{U_q(\mathfrak{sl}_2)},$$

where

$$\Theta := \sum_{n \ge 0} (-1)^n\, q^{-\frac{n(n-1)}{2}}\, \frac{(q - q^{-1})^n}{[n]!}\, F^n \otimes E^n,
\qquad
C := \exp\left(-\frac{\hbar}{2}\, H \otimes H\right), \quad q = e^{\hbar}.$$

Clearly, in the classical limit $q \to 1$ (i.e. $\hbar \to 0$), we have $\mathcal{R} \to 1 \otimes 1$.

For any two finite-dimensional modules $V, W \in U_q(\mathfrak{sl}_2)\text{-}\mathsf{Mod}$, define the linear map $R_{V,W} : V \otimes W \to W \otimes V$ by

$$R_{V,W} := P_{V,W} \circ \mathcal{R},$$

where $P_{V,W} : V \otimes W \to W \otimes V$ is the ordinary flip operator $v \otimes w \mapsto w \otimes v$.

**Fact**

For all $V, W \in U_q(\mathfrak{sl}_2)\text{-}\mathsf{Mod}$, the map $R_{V,W}$ is a $U_q(\mathfrak{sl}_2)$-module isomorphism. This property is equivalent to the quasi-cocommutativity identity

$$\boxed{\;\mathcal{R}\,\Delta(x) = \Delta'(x)\,\mathcal{R}\;} \qquad (\forall x \in U_q(\mathfrak{sl}_2)),$$

where $\Delta'(x) := \tau\bigl(\Delta(x)\bigr)$ (swapping the two tensor factors) is the opposite coproduct. Indeed, on $V \otimes W$ we always have $\Delta(x) \circ P_{V,W} = P_{V,W} \circ \Delta'(x)$, so saying that $R_{V,W} = P_{V,W} \circ \mathcal{R}$ intertwines the $U_q(\mathfrak{sl}_2)$-action reads

$$P_{V,W}\circ\mathcal{R}\circ\Delta(x) = \Delta(x)\circ P_{V,W}\circ\mathcal{R} = P_{V,W}\circ\Delta'(x)\circ\mathcal{R},$$

and canceling the invertible map $P_{V,W}$ on the left reduces this to $\mathcal{R}\,\Delta(x) = \Delta'(x)\,\mathcal{R}$. (By comparison, ordinary cocommutativity is $\Delta' = \Delta$, where $\mathcal{R} = 1\otimes 1$ suffices; in a non-cocommutative quantum group, $\mathcal{R}$ repairs the discrepancy between $\Delta$ and $\Delta'$ by inner conjugation.)

**Example (Computation of the Braiding Matrix $R_{V,V}$ on $V = V_1$)**

Take $V = V_1 = \langle v_{-1}, v_1 \rangle$ and compute the action of $R_{V,V} = P_{V,V} \circ C \Theta : V \otimes V \to V \otimes V$ on each basis vector:

1. On $v_{-1} \otimes v_1$: since $F v_{-1} = 0$ and $E v_1 = 0$, only the $n=0$ term of $\Theta$ survives. Moreover, $(H \otimes H)(v_{-1} \otimes v_1) = (-1)(+1)\, v_{-1} \otimes v_1 = -v_{-1} \otimes v_1$, so

   $$v_{-1} \otimes v_1 \overset{\;\Theta\;}{\longmapsto} v_{-1} \otimes v_1
   \overset{\;C\;}{\longmapsto} e^{\hbar/2}\, v_{-1} \otimes v_1 = q^{1/2}\, v_{-1} \otimes v_1
   \overset{\;P_{V,V}\;}{\longmapsto} q^{1/2}\, v_1 \otimes v_{-1}.$$
2. On $v_1 \otimes v_1$ and $v_{-1} \otimes v_{-1}$: again, because $E v_1 = 0$ or $F v_{-1} = 0$, only the $n=0$ term survives, and $(H\otimes H)$ acts by $(\pm 1)(\pm 1) = +1$, so $C$ multiplies by $e^{-\hbar/2} = q^{-1/2}$. Applying $P_{V,V}$ gives

   $$R_{V,V}(v_1 \otimes v_1) = q^{-1/2}\, v_1 \otimes v_1, \qquad
   R_{V,V}(v_{-1} \otimes v_{-1}) = q^{-1/2}\, v_{-1} \otimes v_{-1}.$$
3. On $v_1 \otimes v_{-1}$: since $F^2 v_1 = 0$, only the $n=0$ and $n=1$ terms (with coefficient $(-1)^1 q^0 (q-q^{-1})/[1]! = -(q-q^{-1})$) of $\Theta$ are nonzero, and both resulting terms have $(H\otimes H)$-eigenvalue $-1$ (so $C$ multiplies both by $q^{1/2}$). Thus

   $$\begin{aligned}
   v_1 \otimes v_{-1}
   &\overset{\;\Theta\;}{\longmapsto} v_1 \otimes v_{-1} - (q - q^{-1})\, v_{-1} \otimes v_1 \\
   &\overset{\;C\;}{\longmapsto} q^{1/2}\, v_1 \otimes v_{-1} - (q^{3/2} - q^{-1/2})\, v_{-1} \otimes v_1 \\
   &\overset{\;P_{V,V}\;}{\longmapsto} q^{1/2}\, v_{-1} \otimes v_1 + (q^{-1/2} - q^{3/2})\, v_1 \otimes v_{-1}.
   \end{aligned}$$

Now set $T := q^{-1/2}\mathrm{id} + q^{1/2}\delta\circ\varepsilon$ and check its action on each basis vector:

$$\begin{aligned}
T(v_{\pm 1}\otimes v_{\pm 1}) &= q^{-1/2}\, v_{\pm 1}\otimes v_{\pm 1}, \\
T(v_{-1}\otimes v_1) &= q^{-1/2}\, v_{-1}\otimes v_1 + q^{1/2}(v_1\otimes v_{-1} - q^{-1} v_{-1}\otimes v_1) = q^{1/2}\, v_1\otimes v_{-1}, \\
T(v_1\otimes v_{-1}) &= q^{-1/2}\, v_1\otimes v_{-1} + q^{1/2}(-q)(v_1\otimes v_{-1} - q^{-1} v_{-1}\otimes v_1) \\
&= (q^{-1/2} - q^{3/2})\, v_1\otimes v_{-1} + q^{1/2}\, v_{-1}\otimes v_1.
\end{aligned}$$

All four values match

$$R_{V,V} = q^{-1/2}\,\mathrm{id} + q^{1/2}\,\delta \circ \varepsilon \;=\; q^{-1/2}\,\Vert + q^{1/2}\,\asymp \;=\; \mathsf{X}_{/}$$

exactly. Thus the universal $R$-matrix of the quantum group $U_q(\mathfrak{sl}_2)$ rigorously reconstructs the Kauffman bracket crossing operator and the Jones polynomial from pure algebra, completing the arc of these notes from topological invariants through TQFTs and categorification to quantum group representation theory.
