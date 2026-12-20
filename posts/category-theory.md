# 范畴论笔记

## 第一章 范畴论基础

### 1.1 格罗滕迪克宇宙

**Definition (Universe，宇宙)**

一个**宇宙**是一个集合 $\mathscr{U}$，满足：

1. 若 $x \in \mathscr{U}$，$y \in \mathscr{U}$，则 $x \cup y \in \mathscr{U}$。
2. 若 $x \in \mathscr{U}$，则 $\mathscr{P}(x) \in \mathscr{U}$。
3. 若 $I \in \mathscr{U}$ 且 $I \to \mathscr{U}$（即一族 $x_\alpha \in \mathscr{U}$，以 $\alpha \in I$ 为指标），则 $\bigcup_{\alpha \in I} x_\alpha \in \mathscr{U}$。

**Example**

$\varnothing$ 是一个宇宙。

**Lemma**

1. 若 $x \in \mathscr{U}$，$y \in x$，则 $y \in \mathscr{U}$。
2. 若 $x \neq \varnothing$，则 $\varnothing \in \mathscr{U}$。
3. 若 $x, y \in \mathscr{U}$，则 $x \cup y \in \mathscr{U}$。
4. 若 $x, y \in \mathscr{U}$，则 $x \times y \in \mathscr{U}$。

**Proof.**

1. $x \in \mathscr{U} \implies \mathscr{P}(x) \in \mathscr{U}$。由于 $y \in x \implies y \in \mathscr{P}(x)$，由 (1) 得 $y \in \mathscr{U}$。
2. $x \in \mathscr{U}$ 且 $y \in x$。由 (1)，$\varnothing \in \mathscr{U}$。
3. 由 $2 = \mathscr{P}(\mathscr{P}(\varnothing)) \in \mathscr{U}$（因为 $\varnothing \in \mathscr{U}$，再应用 (ii) 两次），令 $I = 2$，指标 $0 \mapsto x$，$1 \mapsto y$。由 (iii)，$x \cup y \in \mathscr{U}$。
4. $x \times y = \{(a, b) \mid a \in x,\ b \in y\}$。定义 $(a, b) = \{\{a\}, \{a, b\}\} \in \mathscr{P}(\mathscr{P}(x \cup y))$。于是 $x \times y \subset \mathscr{P}(\mathscr{P}(x \cup y))$。

∎

**Proposition**

1. 若 $I \in \mathscr{U}$ 且 $I \to \mathscr{U}$（$\alpha \mapsto x_\alpha$），则 $\bigcap_{\alpha \in I} x_\alpha \in \mathscr{U}$。
2. 若 $I \in \mathscr{U}$ 且 $I \to \mathscr{U}$，则 $\coprod_{\alpha \in I} x_\alpha \in \mathscr{U}$。
3. 若 $I \in \mathscr{U}$ 且 $I \to \mathscr{U}$，则 $\prod_{\alpha \in I} x_\alpha \in \mathscr{U}$。
4. 若 $x, y \in \mathscr{U}$，则 $y^x := \{f : x \to y\} \in \mathscr{U}$。

**Exercise**

证明 $\mathscr{U} \notin \mathscr{U}$。

**Exercise**

$$\mathscr{P}(\varnothing) \cup \mathscr{P}^2(\varnothing) \cup \mathscr{P}^3(\varnothing) \cup \dots = V_\omega$$

证明 $V_\omega$ 是一个宇宙。

**Definition (Small Set，小集合)**

固定一个宇宙 $\mathscr{U}$，使得 $\mathbb{N} \in \mathscr{U}$。称集合 $x$ 是**小**的，若 $x \in \mathscr{U}$。

### 1.2 范畴

**Definition (Category，范畴)**

一个**范畴**$\mathcal{C}$ 由以下数据组成：

1. 一个集合 $\operatorname{Ob}(\mathcal{C})$，其元素称为 $\mathcal{C}$ 的**对象**（object）。我们用 $x \in \mathcal{C}$ 表示 $x \in \operatorname{Ob}(\mathcal{C})$。
2. 对每对 $X, Y \in \mathcal{C}$，一个集合 $\operatorname{Hom}_{\mathcal{C}}(X, Y)$，其元素称为从 $X$ 到 $Y$ 的**态射**（morphism）。我们用 $X \xrightarrow{f} Y$ 或 $f : X \to Y$ 表示 $f \in \operatorname{Hom}_{\mathcal{C}}(X, Y)$。
3. 对每个 $X, Y, Z$，存在一个映射

$$\operatorname{Hom}_{\mathcal{C}}(Y, Z) \times \operatorname{Hom}_{\mathcal{C}}(X, Y) \to \operatorname{Hom}_{\mathcal{C}}(X, Z)$$

它把 $(g, f)$ 映到态射 $g \circ f$。

这些数据满足：

- **（恒等）**（identity）对每个 $X \in \mathcal{C}$，存在恒等态射 $\mathrm{Id}_X : X \to X$，使得对一切 $f : X \to Y$ 有 $f \circ \mathrm{Id}_X = f$，对一切 $g : Z \to X$ 有 $\mathrm{Id}_X \circ g = g$。
- **（结合律）**（associativity）对态射 $X \xrightarrow{f} Y \xrightarrow{g} Z \xrightarrow{h} W$，有 $h \circ (g \circ f) = (h \circ g) \circ f$。

**Example**

$\mathrm{Id}_X$ 是唯一的。

**Definition (Isomorphism and Groupoid，同构与广群)**

称 $f : X \to Y$ 是一个**同构**，若存在 $g : Y \to X$ 使得 $g \circ f = \mathrm{Id}_X$ 且 $f \circ g = \mathrm{Id}_Y$。此时称 $X$ 与 $Y$ **同构**，记为 $X \cong Y$。

若 $\mathcal{C}$ 的所有态射都是同构，则称 $\mathcal{C}$ 是一个**广群**。

**Definition (Monomorphism and Epimorphism，单态射与满态射)**

1. 称 $f : X \to Y$ 是**单态射**，若对一切 $Z \in \mathcal{C}$，映射

$$\operatorname{Hom}_{\mathcal{C}}(Z, X) \to \operatorname{Hom}_{\mathcal{C}}(Z, Y), \quad g \mapsto f \circ g$$

是单射。

2. 称 $f : X \to Y$ 是**满态射**，若对一切 $Z \in \mathcal{C}$，映射

$$\operatorname{Hom}_{\mathcal{C}}(Y, Z) \to \operatorname{Hom}_{\mathcal{C}}(X, Z), \quad g \mapsto g \circ f$$

是单射。

**Remark**

1. $f : X \to Y$ 在 $\mathcal{C}$ 中是单态射 $\iff$ $f^{\mathrm{op}} : Y \to X$ 在 $\mathcal{C}^{\mathrm{op}}$ 中是满态射。
2. 若 $f$ 是同构，则 $f$ 既是单态射又是满态射。

| 范畴 | 同构 | 单态射/满态射 |
|:--|:--|:--|
| $\mathsf{Set}$ | 双射（bijection） | 单射（injective）/满射（surjective） |
| $\mathsf{Top}$ | 同胚（homeomorphism） | 单射/满射 |
| $\mathsf{Grp}$ | 群同构 | 单同态/满同态 |
| $\mathsf{Abel}$ | 群同构 | 单同态/满同态 |
| $\mathsf{Rng}$ | 环同构 | 单同态/— |
| $(X, \le)$ | 相等 | 所有态射 |

**Definition (Subcategory，子范畴)**

称 $\mathcal{D}$ 是 $\mathcal{C}$ 的一个**子范畴**，若 $\operatorname{Ob}(\mathcal{D}) \subset \operatorname{Ob}(\mathcal{C})$，且对一切 $X, Y \in \mathcal{D}$ 有

$$\operatorname{Hom}_{\mathcal{D}}(X, Y) \subset \operatorname{Hom}_{\mathcal{C}}(X, Y),$$

并且 $\mathcal{D}$ 的复合律是 $\mathcal{C}$ 的复合律的限制。

**Definition (Full Subcategory，满子范畴)**

称 $\mathcal{D}$ 是 $\mathcal{C}$ 的**满子范畴**，当且仅当对一切 $X, Y \in \mathcal{D}$ 有 $\operatorname{Hom}_{\mathcal{D}}(X, Y) = \operatorname{Hom}_{\mathcal{C}}(X, Y)$。

### 1.3 函子与自然变换

**Definition (Functor，函子)**

一个**函子**$F : \mathcal{C} \to \mathcal{D}$ 由以下数据组成：

1. 一个映射 $\operatorname{Ob}(\mathcal{C}) \to \operatorname{Ob}(\mathcal{D})$，把每个对象 $X \in \mathcal{C}$ 映到一个对象 $F(X) \in \mathcal{D}$。
2. 对每对 $X, Y \in \mathcal{C}$，一个映射 $\operatorname{Hom}_{\mathcal{C}}(X, Y) \to \operatorname{Hom}_{\mathcal{D}}(F(X), F(Y))$，$f : X \to Y \mapsto F(f) : F(X) \to F(Y)$。

它们满足：

- $F(\mathrm{Id}_X) = \mathrm{Id}_{F(X)}$。
- $F(g \circ f) = F(g) \circ F(f)$。

**Example**

1. $\mathrm{Id}_{\mathcal{C}} : \mathcal{C} \to \mathcal{C}$。
2. **遗忘函子**（forgetful functor）：$\mathsf{Top} \to \mathsf{Set}$（忠实，不全），$\mathsf{Grp} \to \mathsf{Set}$，$\mathsf{Vect}_k \to \mathsf{Ab}$，$\mathsf{Mod}_A \to \mathsf{Ab}$。
3. **包含函子**（inclusion functor）：$\mathcal{D} \to \mathcal{C}$。若 $\mathcal{D}$ 是满子范畴，则包含函子全忠实；它总是忠实的。
4. **对偶向量空间**（dual vector space）：$D : \mathsf{Vect}_k \to \mathsf{Vect}_k^{op}$，$V \mapsto V^*$，$f : V \to W \mapsto f^* : W^* \to V^*$。$D$ 忠实但不全，除非限制到有限维向量空间。
5. **同调与上同调函子**（homology and cohomology functors）：$H_p : \mathsf{Top} \to \mathsf{Ab}$，$H^p : \mathsf{Top} \to \mathsf{Ab}^{op}$。
6. $F : \mathcal{C} \to \mathcal{D}$ 诱导 $F^{\mathrm{op}} : \mathcal{C}^{\mathrm{op}} \to \mathcal{D}^{\mathrm{op}}$。

**Definition (Faithful, Full, and Fully Faithful，忠实、全与全忠实)**

称函子 $F : \mathcal{C} \to \mathcal{D}$：

1. **忠实**，若对一切 $X, Y \in \mathcal{C}$，$\operatorname{Hom}_{\mathcal{C}}(X, Y) \to \operatorname{Hom}_{\mathcal{D}}(F(X), F(Y))$ 是单射。
2. **全**，若上述映射是满射。
3. **全忠实**，若上述映射是双射。

**Exercise**

证明任意函子 $F$ 把同构映为同构。

**Proof.**

设 $f : X \to Y$ 是同构，则存在 $g : Y \to X$ 使得 $f \circ g = \mathrm{Id}_Y$ 且 $g \circ f = \mathrm{Id}_X$。由函子的定义：

$$F(f \circ g) = F(f) \circ F(g) = F(\mathrm{Id}_Y) = \mathrm{Id}_{F(Y)},$$

且

$$F(g \circ f) = F(g) \circ F(f) = F(\mathrm{Id}_X) = \mathrm{Id}_{F(X)}.$$

于是 $F(f)$ 有右逆 $F(g)$ 和左逆 $F(g)$，故 $F(f)$ 是同构。

∎

**Definition (Natural Transformation，自然变换)**

两个函子 $F, G : \mathcal{C} \to \mathcal{D}$ 之间的一个**自然变换**$\xi : F \to G$ 由一族态射 $\xi_X : F(X) \to G(X)$（$X \in \mathcal{C}$）组成，使得对 $\mathcal{C}$ 中每个 $f : X \to Y$，下图交换：

![交换图：自然变换](assets/posts/category-theory/cd_01.svg)

**Example (Universal Coefficient Theorem，万有系数定理)**

在同调与上同调函子之间存在自然变换 $\xi : H^p(X) \to \operatorname{Hom}_{\mathbb{Z}}(H_p(X), \mathbb{Z})$：

$$\mathsf{Top} \xrightarrow{H_p} \mathsf{Ab} \to \mathsf{Ab}^{op}, \quad X \mapsto H_p(X)$$

$$\mathsf{Top} \xrightarrow{H^p} \mathsf{Ab}^{op}, \quad X \mapsto H^p(X)$$

**Remark**

- 只有一个对象的范畴 $\iff$ **幺半群**（monoid）。
- 只有一个对象的广群 $\iff$ 群。

**Example (Fundamental Groupoid，基本广群)**

对拓扑空间 $X \in \mathsf{Top}$，其**基本广群**$\pi_1(X)$ 是一个广群：

- 对象是点 $x \in X$。
- 态射 $x \to y$ 是从 $x$ 到 $y$ 的**道路**（path）的**同伦类**（homotopy class）。
- 复合是道路的复合。

$$\operatorname{Hom}_{\pi_1(X)}(x, x) = \pi_1(X, x)$$

若存在道路 $x \to y$，则 $\operatorname{Hom}_{\pi_1(X)}(x, x) \cong \operatorname{Hom}_{\pi_1(X)}(y, y)$。

**Remark**

**基本群**（fundamental group）的同构依赖于道路的选取。

**Example**

连续映射 $f : X \to Y$ 诱导函子 $f_* : \pi_1(X) \to \pi_1(Y)$：

$$x \mapsto f(x), \quad [\alpha : x \to x'] \mapsto [f \circ \alpha : f(x) \to f(x')]$$

特别地，$\operatorname{Hom}_{\pi_1(X)}(x, x) \xrightarrow{f_*} \operatorname{Hom}_{\pi_1(Y)}(f(x), f(x))$ 是群同态。

**Definition (Natural Isomorphism，自然同构)**

设 $\xi : F \to G$ 是自然变换。若对一切 $X \in \mathcal{C}$，$\xi_X$ 都是同构，则称 $\xi$ 是**自然同构**。

**Exercise**

证明 $\xi : F \to G$ 是自然同构 $\iff$ 存在 $\eta : G \to F$ 使得 $\eta \circ \xi = \mathrm{Id}_F$ 且 $\xi \circ \eta = \mathrm{Id}_G$。

**Proof.**

由自然同构的定义，存在 $\iota_X$ 使得 $\iota_X \circ \xi_X = \mathrm{Id}_{F(X)}$ 且 $\xi_X \circ \iota_X = \mathrm{Id}_{G(X)}$。下面证明 $\iota$ 确实是自然变换。需要证明下图交换：

![交换图：自然同构的逆自然性](assets/posts/category-theory/cd_02.svg)

由于 $\xi$ 是自然变换，已知 $G(f) \circ \xi_X = \xi_Y \circ F(f)$。两边左复合 $\iota_Y$：

$$\iota_Y \circ G(f) \circ \xi_X = \iota_Y \circ \xi_Y \circ F(f) = F(f).$$

两边右复合 $\iota_X$：

$$\iota_Y \circ G(f) \circ \xi_X \circ \iota_X = F(f) \circ \iota_X \implies \iota_Y \circ G(f) = F(f) \circ \iota_X.$$

故该图交换。

∎

**Example (Double Dual，双重对偶)**

$D^2 : \mathsf{Vect}_k \to \mathsf{Vect}_k$，$V \mapsto V^{**}$。存在自然变换 $\xi : \mathrm{Id} \to D^2$，由 $\xi_V : V \to V^{**}$（**典范嵌入**（canonical embedding））定义。特别地，在 $\mathsf{Vect}_k^{fin}$ 中，$\xi$ 是自然同构。

**Definition (Equivalence，等价)**

称 $F : \mathcal{C} \to \mathcal{D}$ 是一个**等价**，若存在 $G : \mathcal{D} \to \mathcal{C}$ 使得 $G \circ F \cong \mathrm{Id}_{\mathcal{C}}$ 且 $F \circ G \cong \mathrm{Id}_{\mathcal{D}}$。此时称 $\mathcal{C}$ 与 $\mathcal{D}$ **等价**，记为 $\mathcal{C} \simeq \mathcal{D}$。

**Example**

若 $f : X \to Y$ 是**同伦等价**（homotopy equivalence），则 $\pi_1(f) : \pi_1(X) \to \pi_1(Y)$ 是广群之间的等价。

**Exercise**

证明 $\pi_1(X)$ 平凡（$\cong \{e\}$）当且仅当 $X$ **道路连通**（path-connected）且**单连通**（simply connected）。

**Proof.**

- （$\Leftarrow$）设 $X$ 道路连通且单连通。考虑函子 $K : \mathcal{Q} \to \pi_1(X)$，其中 $\mathcal{Q}$ 是单点范畴（一个对象，只有恒等态射）。令 $K(*) = x_0$，其中 $x_0 \in X$ 是任意点。

  1. 回忆 $\pi_1(X)$ 中的态射是道路的同伦类。由于 $X$ 道路连通，对任意 $y, z \in X$ 总存在道路 $f : y \to z$，且它有逆 $f^{-1} : z \to y$。因此 $\pi_1(X)$ 中所有对象都同构，这推出 $K$ 本质满。
  2. 由于 $X$ 单连通，对一切 $x \in X$ 有 $\pi_1(X, x) = \{\mathrm{Id}_x\}$，这推出 $\operatorname{Hom}_{\pi_1(X)}(x, x) = \{\mathrm{Id}_x\}$。因此 $\operatorname{Hom}_{\mathcal{Q}}(*, *) \cong \operatorname{Hom}_{\pi_1(X)}(x_0, x_0)$。故 $K$ 全忠实。

  由定理，$K$ 是等价。

- （$\Rightarrow$）设 $K : \mathcal{Q} \to \pi_1(X)$ 是等价。由于 $K$ 全忠实且本质满：

  1. 证明 $X$ 道路连通：本质满性推出对每个 $x \in X$，存在 $y \in \mathcal{Q}$（故 $y = *$）使得 $K(*) \cong x$。于是存在 $x_0$ 与 $x$ 之间的道路，故 $X$ 道路连通。
  2. 证明 $X$ 单连通：全忠实性推出 $\operatorname{Hom}_{\pi_1(X)}(K(*), K(*)) = \operatorname{Hom}_{\mathcal{Q}}(*, *) = \{\mathrm{Id}_*\}$。于是 $\pi_1(X, x_0) \cong \{e\}$。由于 $X$ 道路连通，任一点处的基本群平凡，故 $X$ 单连通。

∎

**Definition (Essentially Surjective，本质满)**

称 $F : \mathcal{C} \to \mathcal{D}$ **本质满**，若对每个 $Y \in \mathcal{D}$，存在 $X \in \mathcal{C}$ 使得 $F(X) \cong Y$。

**Theorem**

函子 $F : \mathcal{C} \to \mathcal{D}$ 是等价 $\iff$：

1. $F$ 全忠实；
2. $F$ 本质满。

**Proof.**（证明梗概）

设 $G : \mathcal{D} \to \mathcal{C}$ 是 $F$ 的逆。由于 $F \circ G \cong \mathrm{Id}_{\mathcal{D}}$，对任意 $Y \in \mathcal{D}$ 有 $F(G(Y)) \cong Y$，这推出 $F$ 本质满。

$$\operatorname{Hom}_{\mathcal{C}}(X, Y) \xrightarrow{F} \operatorname{Hom}_{\mathcal{D}}(F(X), F(Y))$$

由于 $G \circ F \cong \mathrm{Id}_{\mathcal{C}}$，它诱导 Hom 集上的同构。再结合自然同构，这推出 $F$ 全忠实。

∎

### 1.4 Yoneda 引理

**Definition (Locally Small and Small，局部小与小)**

若对一切 $X, Y \in \mathcal{C}$，$\operatorname{Hom}_{\mathcal{C}}(X, Y)$ 都是小集合，则称范畴 $\mathcal{C}$ **局部小**。

若 $\mathcal{C}$ 局部小且 $\operatorname{Ob}(\mathcal{C})$ 是小集合，则称 $\mathcal{C}$ **小**。

**Definition (Functor Category，函子范畴)**

设 $\mathcal{C}, \mathcal{D}$ 是范畴。**函子范畴**$\mathsf{Fun}(\mathcal{C}, \mathcal{D})$ 定义如下：

- 对象是函子 $F : \mathcal{C} \to \mathcal{D}$；
- 态射是自然变换 $\xi : F \to G$。

**Remark**

- 若 $\mathcal{C}, \mathcal{D}$ 小，则 $\mathsf{Fun}(\mathcal{C}, \mathcal{D})$ 小。
- 若 $\mathcal{C}$ 小而 $\mathcal{D}$ 局部小，则 $\mathsf{Fun}(\mathcal{C}, \mathcal{D})$ 局部小。
- 若 $\mathcal{C}$ 不小，我们可以扩大宇宙使得 $\mathcal{C}$ 变“小”。

**Definition**

设 $\mathcal{C}$ 局部小。对任意 $X \in \mathcal{C}$，有函子 $\mathcal{C}^{op} \to \mathsf{Set}$：

$$Y \mapsto \operatorname{Hom}_{\mathcal{C}}(Y, X)$$

类似地有 $\operatorname{Hom}_{\mathcal{C}}(X, -) : \mathcal{C} \to \mathsf{Set}$。

**Example (Functor of Elements of Order 2，二阶元素函子)**

考虑函子 $F : \mathsf{Grp} \to \mathsf{Set}$，$G \mapsto \{g \in G \mid g^2 = 1\}$。该函子由 $\mathbb{Z}_2$ 表示，即

$$F(G) \cong \operatorname{Hom}_{\mathsf{Grp}}(\mathbb{Z}_2, G).$$

**Definition (Representable Functor，可表函子)**

称函子 $F : \mathcal{C}^{op} \to \mathsf{Set}$ 由 $X \in \mathcal{C}$ **表示**，即**可表**，若 $F \cong \operatorname{Hom}_{\mathcal{C}}(-, X)$。

**Definition (Presheaf，预层)**

$\mathsf{Fun}(\mathcal{C}^{op}, \mathsf{Set})$ 称为 $\mathcal{C}$ 上的**预层**范畴，记为 $\mathsf{PSh}(\mathcal{C})$。

**Definition (Yoneda Embedding，Yoneda 嵌入)**

设 $\mathcal{C}$ 局部小。函子 $\mathfrak{Y} : \mathcal{C} \to \mathsf{Fun}(\mathcal{C}^{op}, \mathsf{Set})$ 称为 **Yoneda 嵌入**：

$$X \mapsto \operatorname{Hom}_{\mathcal{C}}(-, X)$$

对态射 $f : X \to Y$，得到自然变换 $\mathfrak{Y}(f) : \operatorname{Hom}_{\mathcal{C}}(-, X) \to \operatorname{Hom}_{\mathcal{C}}(-, Y)$。

**Remark**

$F$ 可表 $\iff$ $F$ 属于 $\mathfrak{Y}$ 的**本质像**（essential image）。

**Theorem (Yoneda Lemma，Yoneda 引理)**

Yoneda 嵌入 $\mathfrak{Y}$ 全忠实。

**Corollary**

若 $F : \mathcal{C}^{op} \to \mathsf{Set}$ 同时由 $X$ 和 $Y$ 表示，则 $X$ 与 $Y$ **典范同构**（canonically isomorphic）。

**Proof.**

$F \cong \operatorname{Hom}_{\mathcal{C}}(-, X)$ 且 $F \cong \operatorname{Hom}_{\mathcal{C}}(-, Y)$ 推出 $\operatorname{Hom}_{\mathcal{C}}(-, X) \cong \operatorname{Hom}_{\mathcal{C}}(-, Y)$。由于 $\mathfrak{Y}$ 全忠实，这推出 $X \cong Y$。

∎

**Proposition (Yoneda Lemma，Yoneda 引理)**

设 $X \in \mathcal{C}$，$F : \mathcal{C}^{op} \to \mathsf{Set}$。则

$$\operatorname{Hom}_{\mathsf{PSh}(\mathcal{C})}(\mathfrak{Y}(X), F) \cong F(X)$$

其中 $\mathfrak{Y}(X) = \operatorname{Hom}_{\mathcal{C}}(-, X)$。

**Proof.**

考虑自然变换 $\xi : \mathfrak{Y}(X) \to F$。对任意 $Y \in \mathcal{C}$，有 $\xi_Y : \operatorname{Hom}_{\mathcal{C}}(Y, X) \to F(Y)$。设 $g : Z \to X$。由自然性，下图交换：

![交换图：Yoneda 引理的自然性](assets/posts/category-theory/cd_03.svg)

特别地，取 $Y = X$ 及 $\mathrm{Id}_X \in \operatorname{Hom}_{\mathcal{C}}(X, X)$，自然变换 $\xi$ 完全由元素 $\xi_X(\mathrm{Id}_X) \in F(X)$ 决定。反过来，任意元素 $u \in F(X)$ 通过 $\xi_Y(g) = F(g)(u)$ 唯一地确定一个自然变换 $\xi$。

∎

### 1.5 伴随函子

**Definition (Adjunction，伴随)**

一个**伴随**由两个函子 $F : \mathcal{C} \to \mathcal{D}$ 与 $G : \mathcal{D} \to \mathcal{C}$ 以及一个自然同构

$$\operatorname{Hom}_{\mathcal{D}}(F(X), Y) \cong \operatorname{Hom}_{\mathcal{C}}(X, G(Y))$$

（对一切 $X \in \mathcal{C}$，$Y \in \mathcal{D}$）组成。

称 $F$ 是 $G$ 的**左伴随**，$G$ 是 $F$ 的**右伴随**。

**Example (Tensor–Hom Adjunction，张量–Hom 伴随)**

设 $A \in \mathsf{CRing}$，$N \in \mathsf{Mod}_A$。有伴随：

$$\operatorname{Hom}_{\mathsf{Mod}_A}(M \otimes_A N, P) \cong \operatorname{Hom}_{\mathsf{Mod}_A}(M, \operatorname{Hom}_A(N, P))$$

其中 $M, P \in \mathsf{Mod}_A$。于是 $-\otimes_A N : \mathsf{Mod}_A \to \mathsf{Mod}_A$ 左伴随于 $\operatorname{Hom}_A(N, -) : \mathsf{Mod}_A \to \mathsf{Mod}_A$。

**Example**

从代数范畴到 $\mathsf{Set}$ 的遗忘函子通常有左伴随（**自由函子**（free functor））。

**Example**

- 遗忘函子 $\mathsf{Grp} \to \mathsf{Set}$ 有左伴随（**自由群**（free group）函子）：$F(X) = $ 由 $X$ 生成的自由群。

$$\operatorname{Hom}_{\mathsf{Grp}}(F(X), A) \cong \operatorname{Hom}_{\mathsf{Set}}(X, A)$$

- $F : \mathsf{Grp} \to \mathsf{Abel}$。$F(X) = $ 由 $X$ 生成的**自由阿贝尔群**（free abelian group）。
- 遗忘函子 $\mathsf{Top} \to \mathsf{Set}$ 有左伴随。
- 遗忘函子 $\mathsf{Ring} \to \mathsf{Set}$ 有左伴随。$F(X) = $ **多项式环**（polynomial ring）$\mathbb{Z}[X]$。

**Remark**

若 $F : \mathcal{C} \to \mathcal{D}$ 左伴随于 $G : \mathcal{D} \to \mathcal{C}$，则：

- $F^{op} : \mathcal{C}^{op} \to \mathcal{D}^{op}$ 右伴随于 $G^{op} : \mathcal{D}^{op} \to \mathcal{C}^{op}$。
- $F$ 左伴随于 $G$ 蕴含 $G$ 右伴随于 $F$。

**Proposition**

设 $\mathcal{C}, \mathcal{D}$ 局部小。$F : \mathcal{C} \to \mathcal{D}$ 有右伴随 $\iff$ 对每个 $Y \in \mathcal{D}$，函子

$$\operatorname{Hom}_{\mathcal{D}}(F(-), Y) : \mathcal{C}^{op} \to \mathsf{Set}$$

可表。

**Proof.**

- （$\Rightarrow$）设 $G$ 是右伴随。则 $\operatorname{Hom}_{\mathcal{D}}(F(-), Y) = \operatorname{Hom}_{\mathcal{C}}(-, G(Y))$ 由 $G(Y)$ 表示。
- （$\Leftarrow$）设 $\operatorname{Hom}_{\mathcal{D}}(F(-), Y)$ 由 $G(Y)$ 表示。由 Yoneda 引理，$G(Y)$ 在同构意义下唯一。我们得到映射 $\operatorname{Ob}(\mathcal{D}) \to \operatorname{Ob}(\mathcal{C})$，$Y \mapsto G(Y)$。

  对 $\mathcal{D}$ 中的态射 $f : Y \to Y'$，构造 $G(f) : G(Y) \to G(Y')$：

$$\operatorname{Hom}_{\mathcal{C}}(-, G(Y)) = \operatorname{Hom}_{\mathcal{D}}(F(-), Y) \xrightarrow{f \circ (-)} \operatorname{Hom}_{\mathcal{D}}(F(-), Y') = \operatorname{Hom}_{\mathcal{C}}(-, G(Y'))$$

  由 Yoneda 引理，这唯一地确定态射 $G(f) : G(Y) \to G(Y')$。容易验证 $G$ 确实是函子，且 $G$ 右伴随于 $F$。

∎

**Corollary (Uniqueness of Adjoint Functor，伴随函子的唯一性)**

若 $F : \mathcal{C} \to \mathcal{D}$ 有右伴随，则右伴随在同构意义下唯一。

**Exercise**

设 $F : \mathcal{C} \to \mathcal{D}$ 左伴随于 $G : \mathcal{D} \to \mathcal{C}$，$\mathcal{E}$ 是范畴。证明

$$\mathsf{Fun}(\mathcal{E}, \mathcal{C}) \to \mathsf{Fun}(\mathcal{E}, \mathcal{D}), \quad \alpha \mapsto F \circ \alpha$$

左伴随于

$$\mathsf{Fun}(\mathcal{E}, \mathcal{D}) \to \mathsf{Fun}(\mathcal{E}, \mathcal{C}), \quad \beta \mapsto G \circ \beta.$$

**Theorem (Unit–Counit Definition of Adjunction，伴随的单位–余单位定义)**

$F : \mathcal{C} \to \mathcal{D}$ 左伴随于 $G : \mathcal{D} \to \mathcal{C}$ $\iff$ 存在自然变换 $u : \mathrm{Id}_{\mathcal{C}} \to G \circ F$ 和 $v : F \circ G \to \mathrm{Id}_{\mathcal{D}}$，使得下列三角形交换：

![交换图：伴随单位三角恒等式](assets/posts/category-theory/cd_04.svg)

![交换图：伴随余单位三角恒等式](assets/posts/category-theory/cd_05.svg)

**Proof.**

- （$\Rightarrow$）构造伴随同构：

$$\Phi : \operatorname{Hom}_{\mathcal{D}}(F(X), Y) \to \operatorname{Hom}_{\mathcal{C}}(X, G(Y))$$

由下式给出：

$$(f : F(X) \to Y) \mapsto (X \xrightarrow{u_X} G(F(X)) \xrightarrow{G(f)} G(Y))$$

其逆 $\Psi : \operatorname{Hom}_{\mathcal{C}}(X, G(Y)) \to \operatorname{Hom}_{\mathcal{D}}(F(X), Y)$ 为：

$$(g : X \to G(Y)) \mapsto (F(X) \xrightarrow{F(g)} F(G(Y)) \xrightarrow{v_Y} Y)$$

要证明 $F$ 左伴随于 $G$，只需证明 $\Phi \circ \Psi = \mathrm{Id}_{\operatorname{Hom}_{\mathcal{D}}}$ 且 $\Psi \circ \Phi = \mathrm{Id}_{\operatorname{Hom}_{\mathcal{C}}}$。

1. 对 $f : F(X) \to Y$：

$$\Phi(\Psi(f)) = \Phi(X \xrightarrow{u_X} G(F(X)) \xrightarrow{G(f)} G(Y))$$

$$= F(X) \xrightarrow{F(u_X)} F(G(F(X))) \xrightarrow{F(G(f))} F(G(Y)) \xrightarrow{v_Y} Y$$

由 $v$ 的自然性，$v_Y \circ F(G(f)) = f \circ v_{F(X)}$。

又由三角恒等式 $v_{F(X)} \circ F(u_X) = \mathrm{Id}_{F(X)}$。

于是：

$$\Phi(\Psi(f)) = F(X) \xrightarrow{\mathrm{Id}_{F(X)}} F(X) \xrightarrow{f} Y = f.$$

2. 同理可证 $\Psi \circ \Phi = \mathrm{Id}_{\operatorname{Hom}_{\mathcal{C}}}$。

- （$\Leftarrow$）$\operatorname{Hom}_{\mathcal{D}}(F(X), F(X)) \cong \operatorname{Hom}_{\mathcal{C}}(X, G(F(X)))$。

$$\mathrm{Id}_{F(X)} \longmapsto (X \xrightarrow{u_X} G(F(X)))$$

我们得到自然变换 $u : \mathrm{Id}_{\mathcal{C}} \to G \circ F$。容易验证 $u$ 是自然变换。

类似地，$\operatorname{Hom}_{\mathcal{C}}(G(Y), G(Y)) \cong \operatorname{Hom}_{\mathcal{D}}(F(G(Y)), Y)$。

$$\mathrm{Id}_{G(Y)} \longmapsto (F(G(Y)) \xrightarrow{v_Y} Y)$$

这给出 $v : F \circ G \to \mathrm{Id}_{\mathcal{D}}$。

下面验证 $u$ 与 $v$ 满足所需条件。

∎

**Exercise**

设 $F : \mathcal{C} \to \mathcal{D}$ 有右伴随 $G : \mathcal{D} \to \mathcal{C}$。证明 $F$ 全忠实 $\iff$ $u : \mathrm{Id}_{\mathcal{C}} \to G \circ F$ 是自然同构。

**Remark**

$u$ 称为**单位映射**（unit map），$v$ 称为**余单位映射**（counit map）。

**Definition (Conservative Functor，保守函子)**

称 $G : \mathcal{D} \to \mathcal{C}$ **保守**，若对 $\mathcal{D}$ 中任意态射 $f$，$G(f)$ 是同构 $\iff$ $f$ 是同构。

**Exercise**

设 $G : \mathcal{D} \to \mathcal{C}$ 右伴随于 $F : \mathcal{C} \to \mathcal{D}$。若 $F$ 全忠实且 $G$ 保守，则 $G$ 是范畴等价。

## 第二章 极限与余极限

### 2.1 极限与余极限

**Definition (Initial, Final, and Zero Object，始对象、终对象与零对象)**

1. 称 $X \in \mathcal{C}$ 是**始对象**，若对一切 $Y \in \mathcal{C}$，存在唯一态射 $X \to Y$。
2. 称 $X \in \mathcal{C}$ 是**终对象**，若对一切 $Y \in \mathcal{C}$，存在唯一态射 $Y \to X$。
3. 称 $X \in \mathcal{C}$ 是**零对象**，若 $X$ 既是始对象又是终对象。

**Remark**

1. 若 $X, Y$ 都是始对象（或终对象），则 $X \cong Y$，且同构典范。
2. $X \in \mathcal{C}$ 是始对象 $\iff$ $X \in \mathcal{C}^{op}$ 是终对象。

**Example (Examples of Initial, Final, Product, and Coproduct Objects，始对象、终对象、积与余积的例子)**

| 范畴 | 始对象 | 终对象 | 积 | 余积 |
|:--|:--|:--|:--|:--|
| $\mathsf{Set}$ | $\varnothing$ | 单点集 | 笛卡尔积（Cartesian product） | 无交并（disjoint union） |
| $\mathsf{Top}$ | $\varnothing$ | 单点 | 积空间（product space） | 无交并 |
| $\mathsf{Grp}$ | $\{e\}$ | $\{e\}$ | 直积（direct product） | 自由积（free product） |
| $\mathsf{Abel}$ | $0$ | $0$ | 直积 | 直和（direct sum） |
| $\mathsf{Ring}$ | $\mathbb{Z}$ | $0$ | 直积 | 自由积 |
| $\mathsf{CRing}$ | $\mathbb{Z}$ | $0$ | 直积 | 张量积（tensor product） |
| $(X, \le)$ | 极小元 | 极大元 | $\inf$ | $\sup$ |

**Remark**

1. 零对象记为 $0$。
2. 若 $\mathcal{C}$ 有零对象 $0$，则对一切 $X, Y \in \mathcal{C}$，存在唯一态射 $X \to 0$ 与唯一态射 $0 \to Y$。复合

![交换图：零态射的分解](assets/posts/category-theory/cd_06.svg)

称为**零态射**（zero morphism）$0 : X \to Y$。

**Definition (Product，积)**

设 $\{X_\alpha\}_{\alpha \in \Lambda}$ 是 $\mathcal{C}$ 中一族对象。$\{X_\alpha\}$ 的**积**由一个对象 $Y \in \mathcal{C}$ 连同态射 $\pi_\alpha : Y \to X_\alpha$（$\alpha \in \Lambda$）组成，使得对任意 $Z \in \mathcal{C}$ 及态射 $f_\alpha : Z \to X_\alpha$，存在唯一态射 $h : Z \to Y$ 使下图交换：

![交换图：积的万有性质](assets/posts/category-theory/cd_07.svg)

**Example**

在 $\mathcal{C} = \mathsf{Set}$ 中，积为 $Y = \prod_{\alpha \in \Lambda} X_\alpha$，配有**投影**（projection）$\pi_\alpha : Y \to X_\alpha$。

**Definition (Coproduct，余积)**

$\mathcal{C}$ 中的**余积**是 $\mathcal{C}^{op}$ 中的积。$\{X_\alpha\}$ 的余积记为 $\coprod_{\alpha \in \Lambda} X_\alpha$。

**Remark**

1. 若 $\Lambda = \varnothing$，则积是终对象，余积是始对象。
2. 若 $\prod_{\alpha \in \Lambda} X_\alpha$ 存在，则它在典范同构意义下唯一。

**Definition (Diagram，图)**

$\mathcal{C}$ 中的一个**图**是一个**有向图**（oriented graph）的映射

$$F : (\Lambda, E) \to \mathcal{C}.$$

**Remark**

若 $E = \varnothing$，则 $F$ 由一族对象 $\{X_\alpha\}_{\alpha \in \Lambda}$ 组成。

**Definition (Limit，极限)**

$\mathcal{C}$ 中图 $F$ 的一个**极限**由一个对象 $Y \in \mathcal{C}$ 连同态射 $\pi_\alpha : Y \to X_\alpha$（$\alpha \in \Lambda$）组成，满足：

1. 对任意 $Z \in \mathcal{C}$ 及态射 $g_\alpha : Z \to X_\alpha$，存在唯一态射 $h : Z \to Y$ 使下图交换：

![交换图：极限的万有性质](assets/posts/category-theory/cd_08.svg)

2. 对每条边 $e : \alpha \to \beta$，记 $f_e = F(e) : X_\alpha \to X_\beta$，下图交换：

![交换图：极限的边交换条件](assets/posts/category-theory/cd_09.svg)

对象 $Y$ 记为 $\varprojlim F$ 或 $\varprojlim_{\alpha \in \Lambda} X_\alpha$。

**Definition (Colimit，余极限)**

$\mathcal{C}$ 中的**余极限**是 $\mathcal{C}^{op}$ 中的极限。余极限记为 $\varinjlim F$ 或 $\varinjlim_{\alpha \in \Lambda} X_\alpha$。

**Exercise**

证明 $\mathsf{Set} \not\simeq \mathsf{Set}^{op}$。

**Example**

在 $\mathcal{C} = \mathsf{Set}$ 中：

$$\varprojlim F = \left\{ (x_\alpha) \in \prod_{\alpha \in \Lambda} X_\alpha \ \middle|\ \forall e : \alpha \to \beta,\ f_e(x_\alpha) = x_\beta \right\}.$$

**Definition (Equalizer and Coequalizer，等化子与余等化子)**

设 $F$ 是图

![交换图：等化子图](assets/posts/category-theory/cd_10.svg)

其中 $X, Y \in \mathcal{C}$。它的极限称为 $f, g$ 的**等化子**；它的余极限称为**余等化子**。

在 $\mathcal{C} = \mathsf{Set}$ 中：

$$\varprojlim F = \{(x, y) \in X \times Y \mid f(x) = y,\ g(x) = y\} \cong \{x \in X \mid f(x) = g(x)\},$$

$$\varinjlim F = Y/{\sim}, \qquad y \sim y' \iff \exists x \in X \text{ 使得 } f(x) = y,\ g(x) = y'.$$

在各类范畴中，（等化子 / 余等化子）分别是：

- $\mathsf{Grp}$：**子群**（subgroup）/ **正规子群**（normal subgroup）；
- $\mathsf{Abel}$：子群 / 子群；
- $\mathsf{Ring}$：**子环**（subring）/ **双边理想**（two-sided ideal）；
- $\mathsf{CRing}$：子环 / **理想**（ideal）。

**Exercise**

证明：若 $Z \xrightarrow{h} X \overset{f}{\underset{g}{\rightrightarrows}} Y$ 是等化子图，则 $h$ 是单态射。

**Definition (Pullback / Fiber Product，拉回 / 纤维积)**

图

![交换图：拉回角图](assets/posts/category-theory/cd_11.svg)

的极限称为 $f, g$ 的**拉回**（或**纤维积**），记为 $X \times_Z Y$：

![交换图：拉回方块](assets/posts/category-theory/cd_12.svg)

$$f g' = g f'.$$

**Example**

在 $\mathsf{Set}$ 中，

$$X \times_Z Y = \{(x, y) \in X \times Y \mid f(x) = g(y)\} = \bigcup_{z \in Z} f^{-1}(z) \times g^{-1}(z). \tag{*}$$

**Remark**

“拉回”这一术语来自**纤维丛**（fiber bundle），从 $(*)$ 可以看出。

**Definition (Pushout，推出)**

图 $Z \rightrightarrows X, Y$（拉回图的对偶）的余极限称为**推出**，记为 $X \amalg_Z Y$：

![交换图：推出方块](assets/posts/category-theory/cd_13.svg)

**Example**

1. 在 $\mathsf{Top}$ 中，设 $X, Y \subset W$。则

![交换图：拓扑空间中的推出](assets/posts/category-theory/cd_14.svg)

是一个推出。

2. 在 $\mathsf{Grp}$ 中，设 $Z \triangleleft X$，$Z \triangleleft Y$。则

![交换图：群的融合自由积](assets/posts/category-theory/cd_15.svg)

是一个推出（**融合自由积**（amalgamated free product））。

**Example (Tensor Product as a Coequalizer，作为余等化子的张量积)**

设 $A \in \mathsf{Ring}$，$M \in \mathsf{RMod}_A$，$N \in \mathsf{LMod}_A$。则

![交换图：作为余等化子的张量积](assets/posts/category-theory/cd_16.svg)

其中

$$\begin{cases}
f : x \otimes a \otimes y \mapsto xa \otimes y, \\
g : x \otimes a \otimes y \mapsto x \otimes ay, \\
\pi : x \otimes_{\mathbb{Z}} y \mapsto x \otimes_A y,
\end{cases}$$

是 $\mathsf{Abel}$ 中的余等化子图。于是

$$M \otimes_A N = M \otimes_{\mathbb{Z}} N / \{xa \otimes y \sim x \otimes ay\}.$$

**Definition (Inverse Set and Direct Set，逆集与正向集)**

1. 若**偏序集**（partially ordered set）$(X, \le)$ 的任意有限子集 $Y \subset X$ 都有下界（特别地，$X \neq \varnothing$），则称 $(X, \le)$ 是**逆集**。**正向集**是 $(X, \le)^{op}$ 中的逆集。
2. 设 $F : X \to \mathcal{C}$ 是函子，其中 $X$ 视为范畴。若 $X$ 是逆集，则 $\varprojlim F$ 称为**逆极限**；若 $X$ 是正向集，则 $\varinjlim F$ 称为**正向余极限**。

**Example**

**线性序集**（linearly ordered set）既是正向集又是逆集。

**Example**

在 $\mathsf{Top}$ 中：设 $F : \mathbb{N} \to \mathsf{Top}$，$F(n) = S^n$。则 $\varinjlim S^n$ 定义为 $S^\infty$。

**Example**

在 $\mathsf{Set}$ 中，正向余极限为

$$\varinjlim X_\alpha = \coprod_{\alpha \in \Lambda} X_\alpha / {\sim},$$

其中 $x_\alpha \sim x_\beta$，若存在 $\alpha \le \gamma$，$\beta \le \gamma$ 使得 $x_\alpha$ 与 $x_\beta$ 在 $X_\gamma$ 中有相同的像。对 $\mathsf{Top}$ 同样成立。

**Example (Germ，芽)**

设 $M$ 是**光滑流形**（smooth manifold），$x \in M$。$x$ 的**开邻域**（open neighborhood）$V$ 全体按 $\supseteq$ 排序，是一个正向集。若 $x \in V \supseteq W$，有**限制映射**（restriction map）$C^\infty(V) \to C^\infty(W)$。$x$ 处的**芽**是 $\mathsf{CRing}$ 中的正向余极限

$$C^\infty_x = \varinjlim_{x \in V} C^\infty(V).$$

**Remark**

1. 遗忘函子 $\mathsf{Top} \to \mathsf{Set}$ 保持一切极限与余极限。
2. 遗忘函子 $\mathsf{Grp} \to \mathsf{Set}$ 保持一切极限与正向余极限，但不保持余等化子。对 $\mathsf{Abel}$、$\mathsf{CRing}$、$\mathsf{Ring}$ 同样成立。

### 2.2 （余）极限的转化

**Theorem**

下列条件等价：

1. $\mathcal{C}$ 具有所有**小极限**（small limits）。
2. $\mathcal{C}$ 具有**有限极限**（finite limits）与**小逆极限**（small inverse limits）。
3. $\mathcal{C}$ 具有**小积**（small products）与拉回。
4. $\mathcal{C}$ 具有小积与等化子。

**Proof.**

$(1) \Rightarrow (2)$：✓

$(2) \Rightarrow (3)$：我们用有限极限与逆极限构造小积。设 $\Lambda$ 是小集合。对每个有限子集 $P \subseteq \Lambda$，积 $\prod_{\alpha \in P} X_\alpha$ 是有限极限；这定义了函子 $F : \{P \subset \Lambda\} \to \mathcal{C}$。集合 $(\{P \subset \Lambda\}, \supseteq)$ 是逆集，故由 (2)，$\varprojlim F$ 存在。

**Exercise**　证明 $\prod_{\alpha \in \Lambda} X_\alpha = \varprojlim F$。

$(3) \Rightarrow (4)$：我们用小积与拉回构造等化子。给定态射 $f : X \to Y$，由积的万有性质，存在唯一态射 $\mathrm{Id}_X \times f : X \to X \times Y$（由 $(\mathrm{Id}_X, f)$ 决定的典范态射）。对另一个态射 $g : X \to Y$，取拉回

![交换图：由拉回构造等化子](assets/posts/category-theory/cd_17.svg)

注意 $h = h'$。与投影 $\pi_0 : X \times Y \to Y$ 复合：

![交换图：等化子与投影的复合](assets/posts/category-theory/cd_18.svg)

我们得到等化子 $Z \xrightarrow{h} X \overset{f}{\underset{g}{\rightrightarrows}} Y$。故等化子存在。∎

$(4) \Rightarrow (1)$：设 $F : (\Lambda, E) \to \mathcal{C}$ 是图。**断言：** $\varprojlim F$ 是图

![交换图：小极限作为等化子](assets/posts/category-theory/cd_19.svg)

的等化子，其中 $\Delta$ 与 $\pi f_e$ 是逐分量诱导的两个映射（通过展开定义验证）。于是由 (4)，小极限存在。∎

**Example**

$\mathsf{Grp}$ 具有所有小极限与**小余极限**（small colimits）。

**Proof.**

由上述定理，（积 + 等化子）给出所有小极限；对偶地，（余积 + 余等化子）给出所有小余极限。

∎

**Theorem**

设 $\mathcal{C}$ 具有小极限，$F : \mathcal{C} \to \mathcal{D}$ 是函子。下列条件等价：

1. $F$ 保持小极限；
2. $F$ 保持**有限积**（finite products）与小逆极限；
3. $F$ 保持小积与拉回；
4. $F$ 保持小积与等化子。

**Theorem**

下列条件等价：

1. $\mathcal{C}$ 具有所有有限极限；
2. $\mathcal{C}$ 具有终对象与拉回；
3. $\mathcal{C}$ 具有有限积与等化子。

**Proof.**

$(1) \Rightarrow (2)$：✓　$(3) \Rightarrow (1)$：✓

$(2) \Rightarrow (3)$：**Exercise** —— 由终对象与拉回构造有限积。

∎

**Example**

设 $\mathcal{D}$ 具有小极限。证明 $\mathsf{Fun}(\mathcal{C}, \mathcal{D})$ 具有所有小极限。

提示：$(\varprojlim_\alpha G_\alpha)(x) = \varprojlim_\alpha G_\alpha(x)$。

**Example**

$P(\mathcal{C}) = \mathsf{Fun}(\mathcal{C}^{op}, \mathsf{Set})$ 具有所有小极限与小余极限。

**Example**

设 $\mathcal{C}$ 局部小。则 $\operatorname{Hom}_{\mathcal{C}}(X, -) : \mathcal{C} \to \mathsf{Set}$ 保持一切极限：

1. 积：$\operatorname{Hom}_{\mathcal{C}}\left(X, \prod_{\alpha \in \Lambda} Y_\alpha\right) \cong \prod_{\alpha \in \Lambda} \operatorname{Hom}_{\mathcal{C}}(X, Y_\alpha)$；
2. 等化子：$\operatorname{Hom}_{\mathcal{C}}(X, \mathrm{Eq}(f, g)) \cong \mathrm{Eq}(\operatorname{Hom}_{\mathcal{C}}(X, f), \operatorname{Hom}_{\mathcal{C}}(X, g))$。

**Remark**

1. 对余极限，上述结论一般不成立。
2. 因而 Yoneda 嵌入保持一切极限。

### 2.3 极限的可交换性

**Example**

在 $\mathsf{Vect}_k$ 中考虑图

![交换图：向量空间中作为拉回的核](assets/posts/category-theory/cd_20.svg)

**Definition (Kernel，核)**

设 $\mathcal{C}$ 有零对象。拉回 $0 \times_Z Y$ 称为 $g : Y \to Z$ 的**核**，记为 $\ker g$。

**Remark**

在 $\mathsf{Vect}_k$ 中：给定交换方块

![交换图：交换方块](assets/posts/category-theory/cd_21.svg)

有诱导态射

![交换图：核的诱导态射](assets/posts/category-theory/cd_22.svg)

其中 $\alpha$ 由 $\ker f'$ 的万有性质唯一确定。

**Remark**

对图

![交换图：复合态射图](assets/posts/category-theory/cd_23.svg)

的极限而言，复合态射 $gf$ 无关紧要：其极限与仅由 $f$、$g$ 构成的子图的极限相同。

**Remark**

1. 函子 $F : I \to \mathcal{C}$ 是一个图。
2. 不失一般性，可以假设图就是一个函子。

**Proof.**

设 $F : (\Lambda, E) \to \mathcal{C}$ 是图。构造范畴 $I$：

- 对象是顶点 $\alpha \in \Lambda$；
- 态射 $\alpha \to \beta$ 是从 $\alpha$ 到 $\beta$ 的（有向）道路。

则 $F$ 提升为函子 $F' : I \to \mathcal{C}$，且 $\varprojlim F' = \varprojlim F$。

∎

**Theorem**

设 $F : I \times J \to \mathcal{C}$ 是函子，记 $X_{\alpha\beta} = F(\alpha, \beta)$。若 $\varprojlim_{\alpha \in I} \left( \varprojlim_{\beta \in J} X_{\alpha\beta} \right)$ 存在，则它就是 $\varprojlim F$。

**Corollary**

$$\varprojlim_\alpha \varprojlim_\beta X_{\alpha\beta} \cong \varprojlim_\beta \varprojlim_\alpha X_{\alpha\beta}.$$

**Proof.**

1. 设 $I, J$ 小，$\mathcal{C}$ 局部小。
2. 先在 $\mathcal{C} = \mathsf{Set}$ 中验证该定理。
3. 计算：

$$\operatorname{Hom}_{\mathcal{C}}\left(Y, \varprojlim_\alpha \varprojlim_\beta X_{\alpha\beta}\right)
= \varprojlim_\beta \varprojlim_\alpha \operatorname{Hom}_{\mathcal{C}}(Y, X_{\alpha\beta})$$

$$\overset{(2)}{=} \varprojlim_{\alpha\beta} \operatorname{Hom}_{\mathcal{C}}(Y, X_{\alpha\beta})
= \operatorname{Hom}_{\mathcal{C}}\left(Y, \varprojlim_{\alpha\beta} X_{\alpha\beta}\right).$$

由 Yoneda 引理，$\varprojlim_\alpha \varprojlim_\beta X_{\alpha\beta} \cong \varprojlim_{\alpha\beta} X_{\alpha\beta} = \varprojlim F$。

∎

### 2.4 加法范畴与阿贝尔范畴

**Definition (Additive Category，加法范畴)**

范畴 $\mathcal{A}$ 是**加法范畴**，若：

1. $\mathcal{A}$ 有零对象与有限积/余积；
2. 对一切 $X, Y \in \mathcal{A}$，典范态射 $X \amalg Y \to X \times Y$（由

$$\begin{cases}
X \amalg Y \to X \text{ 由 } (X \xrightarrow{\mathrm{Id}_X} X,\ Y \xrightarrow{0} X), \\
X \amalg Y \to Y \text{ 由 } (X \xrightarrow{0} Y,\ Y \xrightarrow{\mathrm{Id}_Y} Y),
\end{cases}$$

确定）是同构。我们把 $X \amalg Y$ 记为 $X \oplus Y$，称为 $X$ 与 $Y$ 的**直和**（direct sum）；

3. 对一切 $f, g : X \to Y$，定义

$$f + g : X \xrightarrow{\Delta} X \times X \cong X \amalg X \xrightarrow{f \amalg g} Y \amalg Y \xrightarrow{\Sigma} Y.$$

这使 $\operatorname{Hom}_{\mathcal{A}}(X, Y)$ 成为**加法幺半群**（additive monoid）；我们要求它是**阿贝尔群**（abelian group）。

**Example**

1. $\mathsf{Abel}$ 是加法范畴。对每个 $A \in \mathsf{Ring}$，$\mathsf{LMod}_A$ 是加法范畴。
2. $\mathsf{Set}$ 不是加法范畴（没有零对象）。$\mathsf{Grp}$ 不是加法范畴（$X * Y \not\cong X \times Y$）。

**Definition (Additive Functor，加法函子)**

设 $\mathcal{C}, \mathcal{D}$ 是加法范畴。若函子 $F : \mathcal{C} \to \mathcal{D}$ 保持有限积（等价地，有限余积），则称 $F$ 是**加法函子**。

**Proposition**

若 $F : \mathcal{C} \to \mathcal{D}$ 是加法函子，则

$$\operatorname{Hom}_{\mathcal{C}}(X, Y) \xrightarrow{F} \operatorname{Hom}_{\mathcal{D}}(F(X), F(Y))$$

是阿贝尔群的同态。

**Example**

设 $\mathcal{A}$ 是加法范畴。证明对一切 $X, Y, Z \in \mathcal{A}$，

$$\operatorname{Hom}_{\mathcal{A}}(Y, Z) \times \operatorname{Hom}_{\mathcal{A}}(X, Y) \to \operatorname{Hom}_{\mathcal{A}}(X, Z)$$

是阿贝尔群的**双线性映射**（bilinear map）。

于是若 $\mathcal{A}$ 局部小，则 $\operatorname{Hom}_{\mathcal{A}}(X, -) : \mathcal{A} \to \mathsf{Set}$ 提升为函子 $\operatorname{Hom}_{\mathcal{A}}(X, -) : \mathcal{A} \to \mathsf{Abel}$。

**Remark**

1. 若 $\mathcal{A}$ 是加法范畴，则 $\mathcal{A}^{op}$ 也是。
2. 若 $\mathcal{A}$ 是加法范畴，则可以在 $\mathcal{A}$ 中定义**链复形**（chain complex）：

$$\cdots \to C_{n+1} \xrightarrow{\partial_{n+1}} C_n \xrightarrow{\partial_n} C_{n-1} \to \cdots$$

以及**链映射**（chain map）与**链同伦**（chain homotopy）。

**Definition (Cokernel，余核)**

设 $f : X \to Y$。零态射 $X \to 0$ 与 $f$ 的推出称为 $f$ 的**余核**，记为

$$\operatorname{coker} f = 0 \sqcup_X Y,$$

配以典范态射 $Y \to \operatorname{coker} f$。

**Definition (Image，像)**

设 $f : X \to Y$，$q : Y \to \operatorname{coker} f$ 是余核态射。$f$ 的**像**定义为

$$\operatorname{im} f = \ker(\operatorname{coker} f) = \ker(q) = 0 \times_{\operatorname{coker} f} Y.$$

**Definition (Coimage，余像)**

设 $f : X \to Y$，$k : \ker f \to X$ 是核态射。$f$ 的**余像**定义为

$$\operatorname{coim} f = \operatorname{coker}(\ker f) = \operatorname{coker}(k) = 0 \sqcup_{\ker f} X.$$

**Definition (Abelian Category，阿贝尔范畴)**

加法范畴 $\mathcal{A}$ 是**阿贝尔范畴**，若：

1. $\mathcal{A}$ 有核与余核；
2. 对每个 $f : X \to Y$，典范态射 $\mathrm{Coim}\, f \to \mathrm{Im}\, f$ 是同构，其中 $\mathrm{Coim}\, f$ 与 $\mathrm{Im}\, f$ 由分解

![交换图：阿贝尔范畴中态射的典范分解](assets/posts/category-theory/cd_24.svg)

定义。于是 $f : X \to \mathrm{Coim}\, f \xrightarrow{\cong} \mathrm{Im}\, f \to Y$。

**Remark**

若 $\mathcal{A}$ 是阿贝尔范畴，则 $\mathcal{A}^{op}$ 也是。

**Example**

1. $\mathsf{Vect}_k$、$\mathsf{Abel}$、$\mathsf{LMod}_A$ 是阿贝尔范畴。
2. 若 $A \in \mathsf{Ring}$ 是（左）**诺特环**（Noetherian），则**有限生成**（finitely generated）$A$-模构成 $\mathsf{LMod}_A$ 的**阿贝尔子范畴**（abelian subcategory）。

**Remark (Homology of a Chain Complex，链复形的同调)**

若 $\mathcal{A}$ 是阿贝尔范畴，则可以定义链复形

$$C_* : \cdots \to C_{n+1} \xrightarrow{\partial_{n+1}} C_n \xrightarrow{\partial_n} C_{n-1} \to \cdots$$

的同调如下。令

$$Z_n(C_*) = \ker \partial_n, \qquad B_n(C_*) = \mathrm{Im}\, \partial_{n+1}.$$

由于 $\partial_n \partial_{n+1} = 0$，态射 $\mathrm{Im}\, \partial_{n+1} \to C_n$ 通过 $\ker \partial_n$ 分解，给出

![交换图：链复形同调的构造](assets/posts/category-theory/cd_25.svg)

定义

$$H_n(C_*) = \ker \partial_n / \mathrm{Im}\, \partial_{n+1} := \operatorname{Coker} \gamma.$$

**Proposition**

设 $\mathcal{A}$ 是加法范畴。

1. $f : X \to Y$ 是单态射 $\iff$ $\ker f = 0$。
2. $X \to Y \overset{f}{\underset{g}{\rightrightarrows}} Z$ 是等化子 $\iff$ $X = \ker(f - g)$。

**Proof.**

1. 由于 $\operatorname{Hom}_{\mathcal{A}}(Z, -) : \mathcal{A} \to \mathsf{Abel}$ 保持极限（特别是核），

$$f \text{ 是单态射} \iff \operatorname{Hom}_{\mathcal{A}}(Z, X) \xrightarrow{f_*} \operatorname{Hom}_{\mathcal{A}}(Z, Y) \text{ 对一切 } Z \in \mathcal{A} \text{ 是单射}$$

$$\iff \ker f_* = 0 \quad \forall Z$$

$$\iff \ker f = 0 \quad (\operatorname{Hom}_{\mathcal{A}}(Z, -) \text{ 保持核}).$$

2. 留作习题。

∎

**Corollary**

若 $\mathcal{A}$ 是阿贝尔范畴，则 $\mathcal{A}$ 具有所有有限极限与有限余极限。

**Proof.**

有限极限可由有限积与等化子实现；有限余极限对偶。

∎

**Corollary**

对每个 $f : X \to Y$，$\ker f \xrightarrow{\alpha} X$ 是单态射。

**Theorem**

设 $\mathcal{A}$ 是阿贝尔范畴。则 $f : X \to Y$ 是同构 $\iff$ $f$ 既是单态射又是满态射。

### 2.5 正合函子

**Definition (Exact Sequence，正合序列)**

若单态射 $\mathrm{Im}\, f \hookrightarrow Y$ 使 $\mathrm{Im}\, f$ 成为 $g$ 的核，则称序列 $X \xrightarrow{f} Y \xrightarrow{g} Z$ 在 $Y$ 处**正合**。

**Exercise**

$X \xrightarrow{f} Y \xrightarrow{g} Z$ 在 $\mathcal{C}$ 中于 $Y$ 处正合 $\iff$ $Z \xrightarrow{g} Y \xrightarrow{f} X$ 在 $\mathcal{C}^{op}$ 中于 $Y$ 处正合。

**Example**

1. $0 \to X \xrightarrow{f} Y$ 正合 $\iff$ $f$ 是单态射。
2. $Y \xrightarrow{g} Z \to 0$ 正合 $\iff$ $g$ 是满态射。
3. $0 \to X \xrightarrow{f} Y \to 0$ 正合 $\iff$ $f$ 是同构。
4. $0 \to X \xrightarrow{f} Y \xrightarrow{g} Z$ 正合 $\iff$ $X = \ker g$。

   $X \xrightarrow{f} Y \xrightarrow{g} Z \to 0$ 正合 $\iff$ $Z = \operatorname{Coker} f$。

5. $0 \to X \xrightarrow{f} Y \xrightarrow{g} Z \to 0$ 是**短正合列**（short exact sequence）$\iff$ $X = \ker g$ 且 $Z = \operatorname{Coker} f$。

**Definition (Left Exact, Right Exact, and Exact Functors，左正合、右正合与正合函子)**

设 $\mathcal{C}, \mathcal{D}$ 有有限极限（或余极限）。若函子 $F : \mathcal{C} \to \mathcal{D}$ 保持有限极限，则称 $F$ **左正合**；若保持有限余极限，则称 **右正合**。若 $F$ 既左正合又右正合，则称 $F$ **正合**。

**Example**

1. $\operatorname{Hom}_{\mathcal{C}}(X, -) : \mathcal{C} \to \mathsf{Set}$ 左正合。
2. 左伴随函子右正合；右伴随函子左正合。

**Theorem**

设 $A, B$ 是阿贝尔范畴。函子 $F : A \to B$ 左正合 $\iff$

1. $F$ 是加法函子；
2. $F$ 把每个正合列 $0 \to X \xrightarrow{f} Y \xrightarrow{g} Z$ 映为正合列 $0 \to F(X) \xrightarrow{F(f)} F(Y) \xrightarrow{F(g)} F(Z)$。

**Proof.**

(1) $\iff$ $F$ 保持有限积。(2) $\iff$ $F$ 保持核 $\iff$ $F$ 保持等化子。故 (1) + (2) $\iff$ $F$ 保持有限极限，即 $F$ 左正合。

∎

**Exercise**

设 $F : A \to B$ 是阿贝尔范畴之间的函子。证明下列条件等价：

1. $F$ 正合；
2. $F$ 把短正合列映为正合列；
3. $F$ 保持任意正合列。

**Definition (Projective and Injective Objects，投射对象与内射对象)**

设 $A$ 是阿贝尔范畴。

1. 称 $P \in A$ 是**投射对象**，若对每个满态射 $f : X \to Y$ 及每个态射 $g : P \to Y$，存在 $h : P \to X$ 使得

![交换图：投射对象](assets/posts/category-theory/cd_26.svg)

交换，即 $f \circ h = g$。

2. 称 $I \in A$ 是**内射对象**，若 $I \in A^{op}$ 是投射对象，即对每个单态射 $Y \hookrightarrow X$ 及每个态射 $Y \to I$，存在态射 $X \to I$ 使得

![交换图：内射对象](assets/posts/category-theory/cd_27.svg)

交换。

**Remark**

在 $\mathsf{Abel}$ 中：$G$ 投射 $\iff$ $G$ **自由**（free）；$G$ 内射 $\iff$ $G$ **可除**（divisible）。例如，$\mathbb{Q}$ 内射，但 $\mathbb{Z}$ 不内射。

**Theorem**

设 $A$ 局部小。下列条件等价：

1. $\operatorname{Hom}_A(P, -) : A \to \mathsf{Abel}$ 正合；
2. $\operatorname{Hom}_A(P, -)$ 右正合；
3. $\operatorname{Hom}_A(P, -)$ 保持满态射；
4. $P$ 是投射对象。

**Proof.**

$(1) \Rightarrow (2)$：✓

$(2) \Rightarrow (3)$：设 $f : Y \to Z$ 是满态射。则 $Y \xrightarrow{f} Z \to 0$ 正合。由于 $\operatorname{Hom}_A(P, -)$ 右正合，

$$\operatorname{Hom}_A(P, Y) \xrightarrow{\operatorname{Hom}_A(P, f)} \operatorname{Hom}_A(P, Z) \to 0$$

正合，即 $\operatorname{Hom}_A(P, f)$ 是满态射。

$(3) \Leftrightarrow (4)$：设 $f : X \to Y$ 是满态射，$g : P \to Y$。

![交换图：投射对象的提升刻画](assets/posts/category-theory/cd_28.svg)

由 (3)，$\operatorname{Hom}_A(P, X) \xrightarrow{f \circ -} \operatorname{Hom}_A(P, Y)$ 是满态射，故对每个 $g \in \operatorname{Hom}_A(P, Y)$，存在 $h \in \operatorname{Hom}_A(P, X)$ 使得 $f \circ h = g$。这正是投射性。

$(3) \Rightarrow (2)$：令 $F = \operatorname{Hom}_A(P, -)$。$F$ 左正合（Hom 保持极限），故 $F$ 是加法函子。设 $X \xrightarrow{f} Y \xrightarrow{g} Z \to 0$ 在 $A$ 中正合。需证明

$$F(X) \xrightarrow{F(f)} F(Y) \xrightarrow{F(g)} F(Z) \to 0 \text{ 正合}.$$

把 $f$ 分解为 $X \twoheadrightarrow \mathrm{Im}\, f \hookrightarrow Y$。则

$$0 \to \mathrm{Im}\, f \to Y \xrightarrow{g} Z \to 0$$

正合。作用 $F$：由 (3)，$F(X) \twoheadrightarrow F(\mathrm{Im}\, f)$ 是满态射，且

$$0 \to F(\mathrm{Im}\, f) \to F(Y) \xrightarrow{F(g)} F(Z) \to 0$$

正合（左正合性 + 对满态射 $g$ 应用 (3)）。于是 $F(X) \to F(Y) \to F(Z) \to 0$ 正合。

∎

**Exercise**

$X \oplus Y$ 是投射对象 $\iff$ $X$ 与 $Y$ 都是投射对象。

**Example**

1. 在 $\mathsf{Abel}$ 中：$0 \to \mathbb{Z} \xrightarrow{2} \mathbb{Z} \to \mathbb{Z}_2 \to 0$ 正合，其中 $2$ 表示乘以 $2$。
2. $0 \to X \xrightarrow{(\mathrm{Id}_X, 0)} X \oplus Y \xrightarrow{(0, \mathrm{Id}_Y)} Y \to 0$ 正合（事实上分裂）。

**Theorem**

给定短正合列的交换图

![交换图：短正合列的态射](assets/posts/category-theory/cd_29.svg)

若 $f_X, f_Z$ 是同构，则 $f_Y$ 是同构。

**Proof.**

(1) 先证 $f_Y$ 是单态射。设 $k : \ker f_Y \to Y$ 是核。记水平映射为 $a : X \to Y$，$a' : X' \to Y'$，$g : Y \to Z$，$g' : Y' \to Z'$，则 $g' f_Y = f_Z g$ 且 $f_Y a = a' f_X$。由于 $f_Y k = 0$，

$$f_Z g k = g' f_Y k = 0.$$

因 $f_Z$ 是单态射，$g k = 0$，故 $k$ 通过 $\ker g \cong X$ 分解，设 $k = a u$。则

$$a' f_X u = f_Y a u = f_Y k = 0.$$

因 $a'$ 是单态射且 $f_X$ 是同构，$u = 0$，故 $k = 0$。由于 $k$ 是单态射，$\ker f_Y = 0$，故 $f_Y$ 是单态射。

对偶地（用余核及 $f_Z$ 是满态射），$f_Y$ 是满态射。由于 $A$ 是阿贝尔范畴，$f_Y$ 是同构。

(2) 或者，利用判别法：$f$ 是同构 $\iff$ 对一切 $W \in A$，$\operatorname{Hom}_A(W, f)$ 是同构（Yoneda），再对每个 $\operatorname{Hom}_A(W, -)$（保持核）在 $\mathsf{Ab}$ 中做同样的图追踪。

∎

**Exercise**

叙述并证明阿贝尔范畴中的**五引理**（five lemma）。

**Definition (Split Exact Sequence，分裂正合序列)**

若存在交换图

![交换图：分裂短正合列](assets/posts/category-theory/cd_30.svg)

（其竖直箭头都是同构），则称短正合列 $0 \to X \to Y \to Z \to 0$ **分裂**。

**Theorem**

$0 \to X \xrightarrow{f} Y \xrightarrow{g} Z \to 0$ 分裂 $\iff$ 存在 $h : Z \to Y$ 使得 $gh = \mathrm{Id}_Z$。

**Proof.**

“$\Rightarrow$” 令 $h = (Z \xrightarrow{(0, \mathrm{Id}_Z)} X \oplus Z \xrightarrow[\cong]{\alpha^{-1}} Y)$，其中 $\alpha : Y \xrightarrow{\cong} X \oplus Z$ 是分裂图中的同构。

“$\Leftarrow$” 给定满足 $gh = \mathrm{Id}_Z$ 的 $h$，考虑交换图

![交换图：分裂短正合列的判定证明](assets/posts/category-theory/cd_31.svg)

由前述定理（因 $\mathrm{Id}_X$ 与 $\mathrm{Id}_Z$ 都是同构），$(f, h)$ 是同构。

∎

**Definition (Semisimple Category，半单范畴)**

若阿贝尔范畴 $A$ 中每个短正合列都分裂，则称 $A$ **半单**。

**Example**

若短正合列 $0 \to X \to Y \to Z \to 0$ 中的 $Z$ 是**投射对象**，则该列分裂（沿满态射 $g : Y \to Z$ 提升 $\mathrm{Id}_Z$）。

**Theorem**

下列条件等价：

1. $A$ 半单；
2. 每个 $X \in A$ 都是投射对象；
3. 每个 $X \in A$ 都是内射对象。

**Proof.**

$(2) \Rightarrow (1)$：由上例。

$(1) \Rightarrow (2)$：设 $A$ 局部小。需证明 $\operatorname{Hom}_A(X, -) : A \to \mathsf{Abel}$ 正合。它左正合，故只需证明它保持满态射。设

$$0 \to Y \to Z \xrightarrow{g} W \to 0$$

是短正合列。由于 $A$ 半单，它分裂，故 $Z \cong Y \oplus W$，且该列同构于

$$0 \to Y \xrightarrow{(\mathrm{Id}_Y, 0)} Y \oplus W \xrightarrow{(0, \mathrm{Id}_W)} W \to 0.$$

作用 $F = \operatorname{Hom}_A(X, -)$：

$$0 \to F(Y) \to F(Y) \oplus F(W) \to F(W) \to 0$$

正合；特别地 $F(Z) \to F(W)$ 是满态射。故 $F$ 右正合，从而正合。

$(1) \Leftrightarrow (3)$：由对偶性（$A$ 半单 $\iff$ $A^{op}$ 半单）。

∎

**Example**

1. $\mathsf{Vect}_k$ 半单。
2. $\mathsf{Abel} = \mathsf{LMod}_{\mathbb{Z}}$ 不半单：$0 \to \mathbb{Z} \xrightarrow{2} \mathbb{Z} \to \mathbb{Z}_2 \to 0$ 不分裂。

**Remark**

若 $F : A \to B$ 是加法函子且 $A$ 半单，则 $F$ 正合。

**Definition (Simple Object，单对象)**

若每个单态射 $Y \hookrightarrow X$ 要么是 $0$，要么是同构，则称 $X \in A$ **单**。

**Example**

1. 在 $\mathsf{Vect}_k$ 中：$V$ 单 $\iff$ $\dim V = 1$。
2. 在 $\mathsf{Abel}$ 中：$G$ 单 $\iff$ 存在素数 $p$ 使 $G \cong \mathbb{Z}_p$。

**Exercise**

$X \in A$ 单 $\iff$ $X \in A^{op}$ 单。

**Remark**

1. 若 $X, Y \in A$ 单，则任意 $f : X \to Y$ 要么是 $0$，要么是同构。
2. 若 $X$ 单，则 $\operatorname{Hom}_A(X, X)$ 是**除环**（division ring）。
3. 若 $X, Y$ 单且 $X \not\cong Y$，则 $\operatorname{Hom}_A(X, Y) = 0$。

**Exercise**

设 $A$ 中每个对象 $X$ 都是单对象的（有限）直和。证明 $A$ 半单。
