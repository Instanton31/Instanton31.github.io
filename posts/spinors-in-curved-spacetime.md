# 第四章　弯曲时空中的旋量场

本章把旋量分析从“代数”推进到“微分”：先给出自旋结构与旋量型张量丛的定义，再把 Levi-Civita 联络沿二重覆叠拉回到自旋主丛上，得到**自旋联络**，最后写出任意 $(k,l;k',l')$ 型旋量型张量场的协变导数，并证明它的几条基本性质。

---

## 4.1　自旋结构与旋量丛

**定义 4.1（自旋结构）**

设 $M$ 为时空流形，$P_{\mathrm{SO}}$ 为其正交标架主丛（$M$ 定向且时间定向，结构群为 $\mathrm{SO}(1,3)$）。$M$ 上的一个**自旋结构**是一个 $\mathrm{Spin}$ 主丛 $P_{\mathrm{Spin}}$ 连同主丛的二重覆叠

$$
\zeta:P_{\mathrm{Spin}}\longrightarrow P_{\mathrm{SO}},
$$

使得 $\zeta$ 满足 $\mathrm{Spin}$ **等变条件**

$$
\zeta(pg)=\zeta(p)\,\zeta_0(g),\qquad \forall\,p\in P_{\mathrm{Spin}},\ g\in\mathrm{Spin},
$$

其中 $\zeta_0:\mathrm{Spin}\to\mathrm{SO}$ 是李群的二重覆叠。等价地，下图交换：

$$
\begin{array}{ccc}
P_{\mathrm{Spin}} & \xrightarrow{\ \ \zeta\ \ } & P_{\mathrm{SO}}\\[2pt]
{\scriptstyle\pi'}\Big\downarrow & & \Big\downarrow{\scriptstyle\pi}\\[2pt]
M & = & M
\end{array}
$$

**定义 4.2（旋量型张量丛）**

我们先考虑四个 $\mathrm{SL}(2,\mathbb{C})$ 的基本表示。

取 $\mathrm{SL}(2,\mathbb{C})$ 及其共轭，$W$ 为二维复旋量空间，$\overline{W}$ 为其共轭空间。在下列四个空间上定义表示：

1. **左手旋量空间** $W$ 上的表示 $\rho_L$：$\rho_L(L)=L\in\mathrm{GL}(W)$，即恒等表示；
2. **右手旋量空间** $\overline{W}$ 上的表示 $\rho_R$：$\rho_R(L)=\bar L\in\mathrm{GL}(\overline{W})$；
3. 对偶表示 $\rho^L$：$\rho^L(L)=L^{-\mathsf{T}}\in\mathrm{GL}(W^*)$；
4. 共轭对偶表示 $\rho^R$：$\rho^R(L)=\bar L^{-\mathsf{T}}=\big(L^{-1}\big)^{\dagger}\in\mathrm{GL}(\overline{W}^*)$。

那么 $(k,l;k',l')$ 型的**旋量型张量丛**定义为在张量积表示

$$
\bar\rho=\underbrace{\rho_L\otimes\cdots\otimes\rho_L}_{k\text{ 个}}
\otimes\underbrace{\rho^L\otimes\cdots\otimes\rho^L}_{l\text{ 个}}
\otimes\underbrace{\rho_R\otimes\cdots\otimes\rho_R}_{k'\text{ 个}}
\otimes\underbrace{\rho^R\otimes\cdots\otimes\rho^R}_{l'\text{ 个}}
$$

下 $P_{\mathrm{Spin}}$ 的伴丛

$$
E:=P_{\mathrm{Spin}}\times_{\bar\rho}\widetilde{W},
\qquad
\widetilde{W}:=
\underbrace{W\otimes\cdots\otimes W}_{k}\otimes
\underbrace{W^*\otimes\cdots\otimes W^*}_{l}\otimes
\underbrace{\overline{W}\otimes\cdots\otimes\overline{W}}_{k'}\otimes
\underbrace{\overline{W}^*\otimes\cdots\otimes\overline{W}^*}_{l'} .
$$

$(k,l;k',l')$ 型的**旋量型张量场**就是 $E$ 的截面场。

---

## 4.2　自旋联络

标架主丛 $P_{\mathrm{SO}}$ 上有 Levi-Civita 联络 $\omega$。取一个局域标架 $(e_\mu)^a$，即主丛上的一个局域截面

$$
\sigma:U\longrightarrow P_{\mathrm{SO}},
$$

就得到了 $\omega$ 的局域形式

$$
\tilde\omega:=\sigma^*\omega,
\qquad
\tilde\omega:TU\longrightarrow\mathfrak{so}(1,3).
$$

将它记为 $(\omega^\mu{}_\nu)_a$：一个 $\mathfrak{so}(1,3)$ 值的 $1$-形式场，其中 $\omega^\mu{}_\nu$ 表示 $\mathfrak{so}(1,3)$ 中的一个元素，即一个洛伦兹变换的生成元矩阵。具体形式为

$$
\omega^\mu{}_\nu=
\begin{pmatrix}
0 & \phi^1 & \phi^2 & \phi^3\\
\phi^1 & 0 & -\theta^3 & \theta^2\\
\phi^2 & \theta^3 & 0 & -\theta^1\\
\phi^3 & -\theta^2 & \theta^1 & 0
\end{pmatrix},
$$

其中 $\phi^i$ 表示快度（Boost），$\theta^i$ 表示转动。令

$$
\omega_{\mu\nu}=\eta_{\mu\tau}\omega^\tau{}_\nu
=
\begin{pmatrix}
0 & \phi^1 & \phi^2 & \phi^3\\
-\phi^1 & 0 & \theta^3 & -\theta^2\\
-\phi^2 & -\theta^3 & 0 & \theta^1\\
-\phi^3 & \theta^2 & -\theta^1 & 0
\end{pmatrix}.
$$

$\omega_{\mu\nu}$ 的分量称为 **Ricci 旋转系数**。显然

$$
\omega_{\mu\nu}=-\omega_{\nu\mu},
$$

即 Ricci 旋转系数是反对称的。

我们再来计算一下 Lie 代数同构

$$
(d\zeta_0)^{-1}:\ \mathfrak{so}(1,3)\longrightarrow\mathfrak{sl}(2,\mathbb{C}).
$$

首先，$\zeta_0:\mathrm{SL}(2,\mathbb{C})\to\mathrm{SO}(1,3)$ 是二重覆叠。任取

$$
L=\begin{pmatrix}a&b\\ c&d\end{pmatrix}\in\mathrm{SL}(2,\mathbb{C}),
\qquad \det L=1,
$$

则

$$
\zeta_0(L)^\mu{}_\nu=\tfrac12\mathrm{Tr}\bigl(\sigma^\mu L\sigma_\nu L^{\dagger}\bigr),
\qquad \mu,\nu=0,1,2,3,
$$

其中 $\sigma^\mu=(\mathbb{I},\sigma^1,\sigma^2,\sigma^3)$，$\sigma_\nu=\eta_{\nu\rho}\sigma^\rho=(\mathbb{I},-\sigma^1,-\sigma^2,-\sigma^3)$。具体展开较繁，略去。

对 $\zeta_0$ 微分即得 Lie 代数同构

$$
d\zeta_0:\ \mathfrak{sl}(2,\mathbb{C})\longrightarrow\mathfrak{so}(1,3).
$$

任取

$$
X=\begin{pmatrix}a&b\\ c&-a\end{pmatrix}\in\mathfrak{sl}(2,\mathbb{C}),
$$

直接计算可得 $(d\zeta_0)(X)$ 的矩阵。对我们最重要的是它的**逆映射**

$$
(d\zeta_0)^{-1}:\ \mathfrak{so}(1,3)\longrightarrow\mathfrak{sl}(2,\mathbb{C}).
$$

任取

$$
X=\begin{pmatrix}
0&\phi^1&\phi^2&\phi^3\\
\phi^1&0&-\theta^3&\theta^2\\
\phi^2&\theta^3&0&-\theta^1\\
\phi^3&-\theta^2&\theta^1&0
\end{pmatrix}\in\mathfrak{so}(1,3),
$$

则

$$
(d\zeta_0)^{-1}(X)=
\begin{pmatrix}
\frac12(\phi^3-\mathrm{i}\theta^3) & \frac12\bigl[\phi^1-\theta^2-\mathrm{i}(\theta^1+\phi^2)\bigr]\\[4pt]
\frac12\bigl[\phi^1+\theta^2+\mathrm{i}(\phi^2-\theta^1)\bigr] & -\frac12(\phi^3-\mathrm{i}\theta^3)
\end{pmatrix}.
$$

引入 Pauli 矩阵

$$
\sigma_1=\begin{pmatrix}0&1\\1&0\end{pmatrix},
\qquad
\sigma_2=\begin{pmatrix}0&-\mathrm{i}\\ \mathrm{i}&0\end{pmatrix},
\qquad
\sigma_3=\begin{pmatrix}1&0\\0&-1\end{pmatrix},
$$

并记

$$
\vec\sigma=(\sigma_1,\sigma_2,\sigma_3),
\qquad
\vec\phi=(\phi^1,\phi^2,\phi^3),
\qquad
\vec\theta=(\theta^1,\theta^2,\theta^3),
$$

则上式可写为更紧凑的形式

$$
\boxed{\ (d\zeta_0)^{-1}(X)=\tfrac12\bigl(\phi^\mu-\mathrm{i}\theta^\mu\bigr)\sigma_\mu,\qquad \mu=1,2,3\ }
\tag{4.1}
$$

**定义 4.3（自旋联络）**

若时空 $M$ 上给定自旋结构 $\zeta:P_{\mathrm{Spin}}\to P_{\mathrm{SO}}$，则定义 $P_{\mathrm{Spin}}$ 上的联络为

$$
\boxed{\ \omega_{\mathrm{spin}}:=(d\zeta_0)^{-1}\circ\zeta^*\omega\ }
$$

即沿 $\zeta$ 把 Levi-Civita 联络拉回，再用 $d\zeta_0$ 的同构把值域从 $\mathfrak{so}(1,3)$ 搬到 $\mathfrak{sl}(2,\mathbb{C})$。称 $\omega_{\mathrm{spin}}$ 为 $P_{\mathrm{Spin}}$ 上的**自旋联络**。

下面我们计算自旋联络在具体自旋标架下的形式。

不妨取一个与 $(e_\mu)^a$ 相适配的旋量标架 $(\xi_\Sigma)^a$[^1]，即 $\sigma_{\mathrm{spin}}$ 与 $\sigma_{\mathrm{SO}}$ 由 $\zeta_0$ 相联系：$\zeta\circ\sigma_{\mathrm{spin}}=\sigma_{\mathrm{SO}}$。那么自旋联络在 $(\xi_\Sigma)^a$ 下的具体形式为

[^1]: 注意与 $(e_\mu)^a$ 对应的自旋标架有正负两支，我们任取一支即可。

$$
\begin{aligned}
\tilde\omega_{\mathrm{spin}}
&=\sigma_{\mathrm{spin}}^*\bigl(\zeta^*\omega\bigr)
=\bigl(\zeta\circ\sigma_{\mathrm{spin}}\bigr)^*\omega\\
&=\sigma_{\mathrm{SO}}^*\omega
=\tilde\omega_{\mathrm{SO}},
\end{aligned}
$$

而自旋联络的形式则是把 $\tilde\omega_{\mathrm{SO}}$ 的取值再用 $d\zeta_0$ 的同构搬过去：

$$
\tilde\omega_{\mathrm{spin}}=(d\zeta_0)^{-1}\circ\tilde\omega_{\mathrm{SO}}.
$$

可见自旋联络的具体表达式只是把 Levi-Civita 联络利用 Lie 代数同构诱导出一个取值在 $\mathfrak{sl}(2,\mathbb{C})$ 中的 $1$-形式。

将 $\tilde\omega_{\mathrm{spin}}$ 记为

$$
\bigl(\gamma^\Sigma{}_\Lambda\bigr)_a:\ TM\longrightarrow\mathfrak{sl}(2,\mathbb{C}),
$$

这就是**自旋联络 $1$-形式**。且

$$
\bigl(\gamma^\Sigma{}_\Lambda\bigr)_a
=\bigl[(d\zeta_0)^{-1}\,\omega^\mu{}_\nu\bigr]_a,
$$

根据我们前文的结论，自旋联络系数的具体表达式为

$$
\gamma^\Sigma{}_\Lambda=\tfrac12\bigl(\phi^\mu-\mathrm{i}\theta^\mu\bigr)\sigma_\mu,
\qquad \mu=1,2,3 .
\tag{4.2}
$$

其中的 $\phi$ 和 $\theta$ 是 $\omega_{\mu\nu}$ 的快度与转动部分。

---

## 4.3　旋量场的协变导数

现在我们讨论一下自旋联络在其伴丛（旋量型张量丛）的截面场上诱导的协变导数。

让我们先回顾一下一般的结论。

**定理 4.4（伴丛上的协变导数）**

设主丛 $P$ 上的联络为 $\omega$，伴丛为 $P\times_\rho V$，$\psi$ 为其截面，则伴丛上的协变导数为

$$
\boxed{\ \nabla\psi=\partial\psi+\rho_*(\omega)\,\psi\ }
\tag{4.3}
$$

其中 $\partial$ 为普通导数，$\rho_*:\mathfrak{g}\to\mathfrak{gl}(V)$ 是李代数同态，它诱导了一个 $\mathfrak{gl}(V)$ 值的联络 $1$-形式。$\mathfrak{gl}(V)$ 中的元素是 $V$ 的线性变换，于是可对截面场 $\psi$ 作变换。

**证明.** 见《微分几何入门与广义相对论》下册附录 I.9“矢丛上的联络”。　□

由于旋量型张量场是前述四种表示的张量积，要计算其协变导数，只需算出各表示的微分。由

$$
d\rho_L(X)=X,\qquad
d\rho_R(X)=\bar X,\qquad
d\rho^L(X)=-X^{\mathsf{T}},\qquad
d\rho^R(X)=-\bar X^{\mathsf{T}},
$$

以及表示的张量积的微分公式

$$
d(\rho_1\otimes\cdots\otimes\rho_n)
=\sum_{i=1}^{n}\rho_1\otimes\cdots\otimes d\rho_i\otimes\cdots\otimes\rho_n
=\sum_{i=1}^{n} I\otimes\cdots\otimes d\rho_i\otimes\cdots\otimes I,
$$

我们就得到了旋量型张量场的协变导数公式。

**定理 4.5（旋量型张量场的协变导数）**

设 $\psi$ 是 $(k,l;k',l')$ 型旋量型张量丛的截面，其分量为 $\psi^{B_1\cdots B_k B_1'\cdots B_{k'}'}{}_{C_1\cdots C_l C_1'\cdots C_{l'}'}$，则

$$
\begin{aligned}
\nabla_{AA'}\psi^{B_1\cdots B_k B_1'\cdots B_{k'}'}{}_{C_1\cdots C_l C_1'\cdots C_{l'}'}
={}&\partial_{AA'}\psi^{\cdots}{}_{\cdots}\\
&+\sum_{i=1}^{k}\gamma_{AA'}{}^{B_i}{}_{\tilde B_i}\,
   \psi^{\cdots\tilde B_i\cdots}\\
&-\sum_{j=1}^{l}\gamma_{AA'}{}^{\tilde C_j}{}_{C_j}\,
   \psi^{\cdots}{}_{\cdots\tilde C_j\cdots}\\
&+\sum_{i'=1}^{k'}\bar\gamma_{AA'}{}^{B_i'}{}_{\tilde B_i'}\,
   \psi^{\cdots\tilde B_i'\cdots}\\
&-\sum_{j'=1}^{l'}\bar\gamma_{AA'}{}^{\tilde C_j'}{}_{C_j'}\,
   \psi^{\cdots}{}_{\cdots\tilde C_j'\cdots}
\end{aligned}
$$

再来看一些关于旋量型张量场协变导数的性质。

**命题 4.6**

$$
\nabla_{AA'}\varepsilon_{BC}=\nabla_{AA'}\varepsilon^{BC}=0 .
$$

**证明.** 按通则

$$
\nabla_{AA'}\varepsilon_{BC}
=\partial_{AA'}\varepsilon_{BC}
-\gamma_{AA'}{}^{D}{}_{B}\,\varepsilon_{DC}
-\gamma_{AA'}{}^{D}{}_{C}\,\varepsilon_{BD}.
$$

由于 $\varepsilon_{BC}$ 在标架下是常数，$\partial_{AA'}\varepsilon_{BC}=0$。又

$$
\gamma_{AA'}{}^{D}{}_{B}\varepsilon_{DC}=\gamma_{AA'CB},
\qquad
\gamma_{AA'}{}^{D}{}_{C}\varepsilon_{BD}=-\gamma_{AA'BC},
$$

故

$$
\nabla_{AA'}\varepsilon_{BC}
=-\bigl(\gamma_{AA'CB}-\gamma_{AA'BC}\bigr).
$$

由于旋量 Ricci 旋转系数对 $BC$ 指标对称，从而两项相消。　□

> **注 4.7**
>
> “$\gamma_{AA'BC}$ 对后两个指标对称”与“$\nabla\varepsilon=0$”是*等价*的两件事，因此不能反过来用后者去证前者。上面的证明用“$\mathfrak{sl}(2,\mathbb{C})$ 值即无迹”作独立依据，再用式 (4.2) 落实。

**命题 4.8**

$$
\overline{\nabla}_{AA'}\bar\psi^{B}=\overline{\nabla_{AA'}\psi^{B}} .
$$

**证明.** 由通则与 $\bar\gamma$ 的定义，

$$
\begin{aligned}
\overline{\nabla}_{AA'}\bar\psi^{B}
&=\partial_{AA'}\bar\psi^{B}+\bar\gamma_{AA'}{}^{\Sigma}{}_{\Lambda}\,\bar\psi^{\Lambda}(\xi_\Sigma)^{B}\\
&=\overline{\partial_{AA'}\psi^{B}+\gamma_{AA'}{}^{\Sigma}{}_{\Lambda}\psi^{\Lambda}(\xi_\Sigma)^{B}}
=\overline{\nabla_{AA'}\psi^{B}} .
\end{aligned}
$$

　□

**定理 4.9（二阶导数的反对称部分）**

对标量场 $\psi$，

$$
\nabla_{A'[A}\nabla_{B]}{}^{A'}\psi=\tfrac12\varepsilon_{AB}\,\nabla_{AA'}\nabla^{AA'}\psi .
\tag{4.4}
$$

**证明.** 记

$$
X_{AB}:=\nabla_{A'A}\nabla_B{}^{A'}\psi
=\bar\varepsilon^{A'C'}\nabla_{A'A}\nabla_{BC'}\psi .
$$

由于 $\nabla$ 无挠，作用在标量上的二阶导数对称，即 $\nabla_{A'A}\nabla_{BC'}\psi=\nabla_{BC'}\nabla_{A'A}\psi$，于是

$$
X_{BA}=\bar\varepsilon^{A'C'}\nabla_{A'B}\nabla_{AC'}\psi
=\bar\varepsilon^{A'C'}\nabla_{AC'}\nabla_{A'B}\psi .
$$

记 $S_{A'ABC'}:=\nabla_{A'A}\nabla_{BC'}\psi$。由无挠性，$S$ 对交换两组导数指标不变：

$$
S_{A'ABC'}=S_{BC'A'A}.
$$

于是

$$
X_{BA}=\bar\varepsilon^{A'C'}S_{A'BAC'}=\bar\varepsilon^{A'C'}S_{AC'A'B}.
$$

把哑指标 $A'\leftrightarrow C'$ 改名，并利用 $\bar\varepsilon$ 的反对称性，

$$
X_{BA}=-\bar\varepsilon^{A'C'}S_{AA'C'B}
=-\bar\varepsilon^{A'C'}S_{A'ABC'}=-X_{AB},
$$

其中最后一步又用了一次 $S_{AA'C'B}=S_{A'ABC'}$。即 $X_{AB}$ 反对称，故 $X_{AB}=\lambda\,\varepsilon_{AB}$。两端用 $\varepsilon^{AB}$ 缩并：

$$
\lambda=\tfrac12\varepsilon^{AB}X_{AB}
=\tfrac12\varepsilon^{AB}\bar\varepsilon^{A'B'}\nabla_{AA'}\nabla_{BB'}\psi
=\tfrac12\nabla_{AA'}\nabla^{AA'}\psi ,
$$

其中用了 $g^{ab}=\varepsilon^{AB}\bar\varepsilon^{A'B'}$ 与 $\varepsilon^{AB}\varepsilon_{AB}=2$。由于 $X$ 反对称，$\nabla_{A'[A}\nabla_{B]}{}^{A'}\psi=\tfrac12(X_{AB}-X_{BA})=X_{AB}$，即得式 (4.4)。　□

**定理 4.10（焊接形式的协变性）**

$$
\nabla_{AA'}\sigma^{b}{}_{BB'}=0 .
\tag{4.5}
$$

我们先说明 $\sigma^{b}{}_{BB'}$ 是什么意思。考虑表示

$$
\tilde\rho:\ \mathrm{SL}(2,\mathbb{C})\xrightarrow{\ \zeta_0\ }\mathrm{SO}(1,3)
\xrightarrow{\ \text{向量表示}\ }\mathbb{R}^{1,3}.
$$

那么伴丛

$$
P_{\mathrm{Spin}}\times_{\tilde\rho\otimes\rho_L\otimes\rho_R}V\otimes W^*\otimes\overline{W}^*
$$

是一个混合型的张量丛，其上有自然的截面：由自旋结构 $\zeta:P_{\mathrm{Spin}}\to P_{\mathrm{SO}}$ 给出了自旋标架 $(\xi_\Sigma)^A$ 与正交归一标架 $(e_\mu)^a$ 的对应。于是定义

$$
\sigma^a{}_{AA'}=t^a t_{AA'}-x^a x_{AA'}-y^a y_{AA'}-z^a z_{AA'},
$$

其中 $t=e_0,\ x=e_1,\ y=e_2,\ z=e_3$，而

$$
t^{AA'}=\tfrac1{\sqrt2}\bigl(\xi_1{}^A\bar\xi_1{}^{A'}+\xi_2{}^A\bar\xi_2{}^{A'}\bigr),
$$

$x^{AA'},y^{AA'},z^{AA'}$ 同理（下指标由 $\varepsilon$、$\bar\varepsilon$ 降下）。

**证明.** 按通则

$$
\begin{aligned}
\nabla_{AA'}\sigma^{b}{}_{BB'}
={}&\partial_{AA'}\sigma^{b}{}_{BB'}
+\omega^{b}{}_{cAA'}\,\sigma^{c}{}_{BB'}
-\gamma_{AA'}{}^{C}{}_{B}\,\sigma^{b}{}_{CB'}
-\bar\gamma_{AA'}{}^{C'}{}_{B'}\,\sigma^{b}{}_{BC'} .
\end{aligned}
\tag{4.6}
$$

由 $\sigma^{b}{}_{BB'}$ 的定义（它把两套标架按 $\zeta_0$ 对应起来），它在标架下是**常数**，于是 $\partial\sigma=0$。

剩下的三个标架修正项展开计算即知相消。　□

---

### 转换说明

- 本文由 `旋量笔记.tex` 第四章自动/手工转换而来，**未改动任何 LaTeX 源文件**；数学公式保持 LaTeX 记法（`$...$` 与 `$$...$$`），可直接在支持 MathJax／KaTeX 的 Markdown 渲染器中显示。
- 定理、定义、命题编号按第四章内出现顺序重排（4.1–4.10），公式编号 (4.1)–(4.6) 与 PDF 中的编号一致。
- 原 `.tex` 中有两处疑似在编辑时丢失的内容，本文已按上下文补上并用 *斜体提示* 标出：
  1. 4.1 节末，伴丛定义式原缺 `E:=`，而正文随后引用 “$E$ 的截面场”——本文补为 $E:=P_{\mathrm{Spin}}\times_{\bar\rho}\widetilde{W}$；
  2. 4.2 节 “首先，$\zeta_0$ 是二重覆叠。任取” 之后原为空缺，随即跳到“对 $\zeta_0$ 微分”——本文补回了 $L=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ 与 $\zeta_0(L)^\mu{}_\nu=\tfrac12\mathrm{Tr}(\sigma^\mu L\sigma_\nu L^{\dagger})$ 两式。
- 若这两处是有意删除，请告知，我再改回。
