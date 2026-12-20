# 旋量笔记

*Spinors and Spinor Analysis*

## 第一章 共轭空间与旋量空间

在这个笔记中，为了符号简洁和证明过程的直观，我们做两点约定：

1. 在张量展开为具体分量形式的时候省略抽象指标；
2. 用 $\varepsilon_1$ 代替 $o$，用 $\varepsilon_2$ 代替 $\iota$（这里的 $\varepsilon_1$ 与 $\varepsilon_2$ 还额外要求是对偶基）。

### 1.1 共轭空间

**Definition (Conjugate Space，共轭空间)**

设 $W$ 为一个 $\mathbb{C}$-线性空间，定义 $W$ 的共轭空间 $\overline{W}$ 如下：

- 仍取 $W$ 的加法群；
- 定义 $\overline{W}$ 上的数乘如下

$$\bullet:\ \mathbb{C}\times W\longrightarrow W,\qquad
c\bullet\omega:=\bar c\cdot\omega\quad(\forall c\in\mathbb{C},\ \omega\in\overline{W}),$$

其中右边的 $\cdot$ 作为 $W$ 上的数乘。

容易验证 $\overline{W}$ 确实在 $\bullet$ 下构成一个 $\mathbb{C}$-线性空间。

**Remark**

1. 考虑 $\overline{\cdot}:W\to\overline{W}$ 作为集合的恒等映射。自然 $\overline{\cdot}$ 为一个双射，那么这是否是线性同构呢？任取 $x^\mu e_\mu\in W$，则

   $$\overline{x^\mu e_\mu}=x^\mu e_\mu=\bar x^\mu\bullet e_\mu,$$

   可见 $\overline{\cdot}$ 为一个反线性映射（而非线性映射）。

2. 已有 $\overline{\cdot}:W\to\overline{W}$ 作为反线性映射，可自然诱导

   $$\overline{\cdot}^{\,*}:W^*\longrightarrow\overline{W}^{\,*},$$

   定义为：任取 $\phi\in W^*$，令

   $$\bar\phi^*(\bar\xi):=\overline{\phi(\xi)}\qquad(\forall\,\xi\in W).$$

   容易验证 $\overline{\cdot}^{\,*}$ 也是 $W^*\to\overline{W}^{\,*}$ 的反线性映射。

**Proposition**

若 $W,V$ 为复线性空间，那么

$$\overline{W\otimes V}=\overline{W}\otimes\overline{V}.$$

**Corollary**

考虑空间 $W\otimes\overline{W}$。由上面的结论

$$\overline{W\otimes\overline{W}}=\overline{W}\otimes W\cong W\otimes\overline{W},$$

即 $W\otimes\overline{W}$ 的共轭自然同构于自身。那么取

$$V=\bigl\{v\in W\otimes\overline{W}\ \big|\ v=\bar v\bigr\},$$

是一个实线性子空间，且

$$\dim_\mathbb{R}V=\dim_\mathbb{C}\bigl(W\otimes\overline{W}\bigr).$$

### 1.2 旋量空间

**Definition (Spin Space，旋量空间)**

设 $W$ 为一个 $\mathbb{C}$-线性空间且 $\dim W=2$。取 $\varepsilon_{AB}\in\Lambda^2W^*$ 且 $\varepsilon_{AB}\neq0$，则称 $(W,\varepsilon_{AB})$ 为一个旋量空间，$\varepsilon_{AB}$ 称为旋量度规。

**Remark**

1. $\dim\Lambda^2W^*=\binom{2}{2}=1$，从而 $\varepsilon_{AB}$ 总可写为两个 $1$-形式的楔积：

   $$\varepsilon_{AB}=\varepsilon_1\wedge\varepsilon_2.$$

   又由于 $\varepsilon_{AB}\neq0$，这等价于 $\varepsilon_1,\varepsilon_2\neq0$ 且 $\varepsilon_1\neq c\,\varepsilon_2$，等价于 $\varepsilon_1$ 与 $\varepsilon_2$ 线性无关，即 $W^*=\operatorname{span}\{\varepsilon_1,\varepsilon_2\}$。以 $\varepsilon_1,\varepsilon_2$ 为基，$\varepsilon_{AB}$ 的矩阵为

   $$\varepsilon_{\mu\nu}=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.$$

2. $\varepsilon_{AB}$ 可在 $\overline{W}$ 上也自然诱导一个旋量度规 $\bar\varepsilon_{A'B'}$，定义为

   $$\bar\varepsilon_{A'B'}=\bar\varepsilon_1\wedge\bar\varepsilon_2,$$

   从而 $\overline{W}$ 也成为一个旋量空间。$W$ 称为左手旋量空间，$\overline{W}$ 称为右手旋量空间。

**Proposition (Induced Isomorphism，诱导同构)**

$\varepsilon_{AB}$ 给出了一个 $W\to W^*$ 的同构：

$$\xi_B:=\varepsilon_{AB}\xi^A.$$

**Proof.**

线性性显然。由于 $\dim W=\dim W^*$，只需说明 $\varepsilon_{AB}$ 诱导的线性映射是单射即可。若

$$\varepsilon_{AB}\xi^A=0,$$

则

$$\varepsilon_1(\xi)\,\varepsilon_2-\varepsilon_2(\xi)\,\varepsilon_1=0
\ \Longrightarrow\
\varepsilon_1(\xi)=0\ \text{且}\ \varepsilon_2(\xi)=0
\ \Longrightarrow\
\xi=0.$$

故为同构。

∎

**Proposition (Raising and Lowering，升降互逆)**

定义

$$\varepsilon^{AB}:=\varepsilon^1\wedge\varepsilon^2,$$

其中 $\varepsilon^1,\varepsilon^2$ 是 $\varepsilon_1,\varepsilon_2$ 的自然对偶基；再定义 $\xi^A:=\varepsilon^{AB}\xi_B$。则 $\varepsilon_{AB}$ 与 $\varepsilon^{AB}$ 诱导的升降指标映射互逆。

**Proof.**

任取

$$\xi^A=\xi_1\varepsilon^1+\xi_2\varepsilon^2,$$

那么

$$\xi_B=\varepsilon_{AB}\xi^A=\xi_1\varepsilon_2-\xi_2\varepsilon_1,\qquad
\varepsilon^{AB}\xi_B=\xi_1\varepsilon^1+\xi_2\varepsilon^2=\xi^A.$$

因此的确可以用 $\varepsilon_{AB}$ 与 $\varepsilon^{AB}$ 升降指标。

∎

**Proposition (Properties of the Spinor Metric，旋量度规的性质)**

1. $\varepsilon^{AB}\varepsilon_{AC}=\delta^B{}_C$（恒等映射）；
2. $\varepsilon^{AB}\varepsilon_{AB}=2$；
3. $\xi_A\xi^A=0$。

**Proof.**

1. 对第 $1,3$ 槽缩并：

   $$\begin{aligned}
   \bigl(\varepsilon^1\varepsilon^2-\varepsilon^2\varepsilon^1\bigr)\bigl(\varepsilon_1\varepsilon_2-\varepsilon_2\varepsilon_1\bigr)
   &=\varepsilon^1\varepsilon^2\varepsilon_1\varepsilon_2-\varepsilon^2\varepsilon^1\varepsilon_1\varepsilon_2
   -\varepsilon^1\varepsilon^2\varepsilon_2\varepsilon_1+\varepsilon^2\varepsilon^1\varepsilon_2\varepsilon_1\\
   &=\varepsilon^1\varepsilon_1+\varepsilon^2\varepsilon_2=\delta^B{}_C.
   \end{aligned}$$

2. 由 (1) 的结论立刻得到（令 $B=C$ 并求迹）。

3.

   $$\xi_A\xi^A=\varepsilon_{AB}\xi^B\xi^A=-\varepsilon_{AB}\xi^B\xi^A\ \Longrightarrow\ \xi_A\xi^A=0,$$

   因为 $\xi^B\xi^A$ 关于 $A,B$ 对称而 $\varepsilon_{BA}$ 反对称。

∎

## 第二章 旋量空间与矢量空间

### 2.1 Minkowski 空间

**Definition (Minkowski Space，Minkowski 空间)**

考虑复向量空间 $W\otimes\overline{W}$，取其实子空间

$$V=\bigl\{v\in W\otimes\overline{W}\ \big|\ \bar v=v\bigr\},\qquad \dim_\mathbb{R}V=4.$$

**Remark**

1. 容易验证，下面四个矢量为 $V$ 的一组基底：

   $$\begin{aligned}
   t^{AA'}&=\frac{1}{\sqrt2}\bigl(\varepsilon^{1}\bar\varepsilon^{1}+\varepsilon^{2}\bar\varepsilon^{2}\bigr),\\
   x^{AA'}&=\frac{1}{\sqrt2}\bigl(\varepsilon^{1}\bar\varepsilon^{2}+\varepsilon^{2}\bar\varepsilon^{1}\bigr),\\
   y^{AA'}&=\frac{1}{\sqrt2\,\mathrm{i}}\bigl(\varepsilon^{1}\bar\varepsilon^{2}-\varepsilon^{2}\bar\varepsilon^{1}\bigr),\\
   z^{AA'}&=\frac{1}{\sqrt2}\bigl(\varepsilon^{1}\bar\varepsilon^{1}-\varepsilon^{2}\bar\varepsilon^{2}\bigr).
   \end{aligned}$$

   再考虑 $W\otimes\overline{W}$ 上的 $(0,2)$ 型张量

   $$g_{AA'BB'}=\varepsilon_{AB}\,\bar\varepsilon_{A'B'}.$$

   展开得

   $$g_{AA'BB'}=\varepsilon_1\bar\varepsilon_1\varepsilon_2\bar\varepsilon_2
   -\varepsilon_2\bar\varepsilon_1\varepsilon_1\bar\varepsilon_2
   -\varepsilon_1\bar\varepsilon_2\varepsilon_2\bar\varepsilon_1
   +\varepsilon_2\bar\varepsilon_2\varepsilon_1\bar\varepsilon_1.$$

   显然 $g_{AA'BB'}$ 可以写为 $V$ 上的 $(0,2)$ 型张量，且关于 $AA'\leftrightarrow BB'$ 对称。

   直接计算：

   $$g_{AA'BB'}\,t^{AA'}t^{BB'}=1,$$

   $$g_{AA'BB'}\,x^{AA'}x^{BB'}=g_{AA'BB'}\,y^{AA'}y^{BB'}=g_{AA'BB'}\,z^{AA'}z^{BB'}=-1,$$

   $$g_{AA'BB'}\,x_i^{AA'}x_j^{BB'}=0\quad(x_i\neq x_j),$$

   即 $\{t^{AA'},x^{AA'},y^{AA'},z^{AA'}\}$ 关于 $g_{AA'BB'}$ 正交归一。因此 $g_{AA'BB'}$ 是一个以 $\{t,x,y,z\}$ 为基底的、号差为 $(+,-,-,-)$ 的洛伦兹度规。

2. 考虑

   $$e_{AA'BB'CC'DD'}=(t\wedge x\wedge y\wedge z)_{AA'BB'CC'DD'}\in\Lambda^4V^*,$$

   它给出了 $V$ 上的一个标准定向。展开计算后得

   $$e_{AA'BB'CC'DD'}=\mathrm{i}\Bigl(\varepsilon_{AB}\varepsilon_{CD}\bar\varepsilon_{A'C'}\bar\varepsilon_{B'D'}
   -\bar\varepsilon_{A'B'}\bar\varepsilon_{C'D'}\varepsilon_{AC}\varepsilon_{BD}\Bigr),$$

   而

   $$\varepsilon^{AA'BB'CC'DD'}\varepsilon_{AA'BB'CC'DD'}=-4!$$

   （这是因为 $t,x,y,z$ 的每一个排列都贡献 $-1$。）

3. $g$ 的逆度规为

   $$g^{AA'BB'}=\varepsilon^{AB}\bar\varepsilon^{A'B'}.$$

**Proof.**

任何 $V$ 中的矢量都可以写为

$$k^{AA'}=\sum\xi^A\bar\chi^{A'}.$$

那么

$$k_{BB'}=g_{AA'BB'}k^{AA'}=\sum\xi_B\bar\chi_{B'},
\qquad
g^{AA'BB'}k_{BB'}=\sum\xi^A\bar\chi^{A'}=k^{AA'}.$$

这两个等式是因为 $\varepsilon^{AB}$ 与 $\varepsilon_{AB}$ 的互逆性而成立。从而我们可以使用 $g$ 与 $g^{-1}$ 对 $V$ 上张量的指标进行升降。

∎

### 2.2 类光旗帜

**Proposition (Spinor Representation of Null Vectors，类光矢量的旋量表示)**

$V$ 中任何类光矢量都可以表示为如下形式：

$$k^{AA'}=\xi^A\bar\xi^{A'}\quad\text{或}\quad -\xi^A\bar\xi^{A'},$$

其中 $\xi^A$ 是一个旋量。

**Proof.**

考虑 $V$ 中矢量在基底 $\{e^i\bar e^{i'}\}$ 下的分量矩阵

$$k^{ij'}=\begin{pmatrix}k_{11}&k_{12}\\ k_{21}&k_{22}\end{pmatrix}.$$

此矩阵要满足两个条件：

1. $k^{AA'}$ 实 $\Longrightarrow$ $k_{11},k_{22}$ 实且 $k_{21}=\overline{k_{12}}$；
2. 类光：$k_{AA'}k^{AA'}=0\Longrightarrow \det k^{ij'}=0$。

设 $\xi=\xi_1e^1+\xi_2e^2$，那么得到方程

$$k_{11}=|\xi_1|^2,\quad k_{12}=\xi_1\bar\xi_2,\quad
k_{21}=\xi_2\bar\xi_1,\quad k_{22}=|\xi_2|^2.$$

1. 若 $k_{11}\neq0$，那么构造（不妨设 $k_{11}>0$）

   $$\xi_1=\sqrt{k_{11}},\qquad \xi_2=\frac{k_{21}}{\sqrt{k_{11}}}.$$

2. 若 $k_{11}=0$（不妨设 $k_{22}>0$），显然此时必有 $k_{22}\neq0$，否则 $k=0$。构造

   $$\xi_2=\sqrt{k_{22}},\qquad \xi_1=\frac{k_{12}}{\sqrt{k_{22}}}.$$

对于 $k_{11}<0$ 或 $k_{22}<0$ 的情况，会自动带上负号。

∎

**Remark**

1. 根据类光矢量的旋量表示是否带负号，约定 $\xi\bar\xi$ 形式（不带负号）的类光矢量方向为未来。
2. $\xi^A$ 的选择不唯一，可以相差一个相因子 $e^{\mathrm{i}\theta}$。

**Definition (Null Flag，类光旗帜)**

给定旋量 $\xi^A$，定义

$$F^{AA'BB'}=\xi^A\xi^B\bar\varepsilon^{A'B'}+\bar\xi^{A'}\bar\xi^{B'}\varepsilon^{AB}$$

为 $\xi^A$ 对应的类光旗帜，易见 $F\in\Lambda^2V$。给定一个类光旗帜，可以确定旋量至多差一个正负号。

**Remark**

记 $k^{AA'}=\xi^A\bar\xi^{A'}$，考虑到 $\varepsilon_{AB}\xi^A\xi^B=0$，则易见

- $F^{AA'BB'}F_{AA'BB'}=0$；
- $F^{AA'BB'}k_{BB'}=0$。

**Lemma**

设 $F^{AA'BB'}$ 为 $\xi^A$ 对应的类光旗帜，则存在类空矢量

$$m^{BB'}\in k^\perp/k^{AA'},$$

使得

$$F^{AA'BB'}=k^{AA'}\wedge m^{BB'}.$$

### 2.3 行列式的旋量表达式

**Lemma (Determinant，行列式)**

设 $L^A{}_B\in W\otimes W^*$ 为 $W$ 上一线性映射，那么 $L^A{}_B$ 作为矩阵的行列式为

$$\det(L)=\tfrac12\,\varepsilon_{AB}\,\varepsilon^{CD}\,L^A{}_C\,L^B{}_D.$$

**Proof.**

展开

$$\begin{aligned}
\varepsilon_{AB}\varepsilon^{CD}
&=\varepsilon_1\varepsilon_2\varepsilon^1\varepsilon^2-\varepsilon_2\varepsilon_1\varepsilon^1\varepsilon^2
-\varepsilon_1\varepsilon_2\varepsilon^2\varepsilon^1+\varepsilon_2\varepsilon_1\varepsilon^2\varepsilon^1.
\end{aligned}$$

此时 $L$ 在 $\varepsilon_1,\varepsilon_2$ 基底下的矩阵为

$$L=\begin{pmatrix}L_{11}&L_{12}\\ L_{21}&L_{22}\end{pmatrix}.$$

只有对应次序的项不为零，于是

$$\begin{aligned}
\tfrac12\varepsilon_{AB}\varepsilon^{CD}L^A{}_CL^B{}_D
&=\tfrac12\bigl(L_{11}L_{22}-L_{21}L_{12}-L_{12}L_{21}+L_{22}L_{11}\bigr)\\
&=L_{11}L_{22}-L_{12}L_{21}=\det(L).
\end{aligned}$$

∎

### 2.4 $\operatorname{SL}(2,\mathbb{C})$ 与 Lorentz 群

**Proposition (Characterization of $\operatorname{SL}(2,\mathbb{C})$ Elements，$\operatorname{SL}(2,\mathbb{C})$ 元素的刻画)**

设 $L^A{}_C\in\operatorname{SL}(2,\mathbb{C})$，则

$$L^A{}_C\in\operatorname{SL}(2,\mathbb{C})
\iff L^A{}_C\,L^B{}_D\,\varepsilon_{AB}=\varepsilon_{CD}.$$

**Proof.**

由上一个引理，

$$L^A{}_C\in\operatorname{SL}(2,\mathbb{C})\iff \det L=1
\iff \varepsilon_{AB}\varepsilon^{CD}L^A{}_CL^B{}_D=2.$$

注意张量 $\varepsilon_{AB}L^A{}_CL^B{}_D$ 关于 $C,D$ 反对称，于是在基底下的矩阵为

$$\begin{pmatrix}0&\lambda\\-\lambda&0\end{pmatrix},$$

与 $\varepsilon^{CD}$ 缩并得

$$2\lambda=2\ \Longrightarrow\ \lambda=1,$$

即

$$\varepsilon_{AB}L^A{}_CL^B{}_D=\varepsilon_1\varepsilon_2-\varepsilon_2\varepsilon_1=\varepsilon_{CD}.$$

∎

**Remark**

给定 $L^A{}_B\in\operatorname{SL}(2,\mathbb{C})$，构造如下 $V$ 上的线性变换

$$\Lambda^{AA'}{}_{BB'}=L^A{}_B\,\bar L^{A'}{}_{B'}.$$

由于

$$\begin{aligned}
\Lambda^{AA'}{}_{CC'}\Lambda^{BB'}{}_{DD'}\,g_{AA'BB'}
&=\bigl(L^A{}_CL^B{}_D\varepsilon_{AB}\bigr)\bigl(\bar L^{A'}{}_{C'}\bar L^{B'}{}_{D'}\bar\varepsilon_{A'B'}\bigr)\\
&=\varepsilon_{CD}\bar\varepsilon_{C'D'}\\
&=g_{CC'DD'},
\end{aligned}$$

即 $\Lambda$ 保持 $V$ 上的 Lorentz 度规，故 $\Lambda\in O(1,3)$。事实上我们可以证明下面的定理。

**Theorem (Double Cover，二重覆盖)**

映射

$$L^A{}_B\longmapsto \Lambda^{AA'}{}_{BB'}=L^A{}_B\bar L^{A'}{}_{B'}$$

给出了 $\operatorname{SL}(2,\mathbb{C})\to L^\uparrow_+$ 的一个二重覆盖。

### 2.5 二阶张量的旋量分解

我们再来考虑利用旋量对 $V$ 上的二阶张量进行分解。首先考虑一个引理。

**Lemma (Decomposition of $T_{AA'BB'}$，$T_{AA'BB'}$ 的分解)**

取 $T_{AA'BB'}\in W\otimes\overline{W}\otimes W\otimes\overline{W}$，则

$$T_{AA'BB'}=T_{(AB)(A'B')}+T_{(AB)[A'B']}+T_{[AB](A'B')}+T_{[AB][A'B']}.$$

**Proof.**

展开计算即可。

∎

**Corollary**

由引理立刻得到

1. $\tfrac12\bigl(T_{AA'BB'}-T_{BB'AA'}\bigr)=T_{(AB)[A'B']}+T_{[AB](A'B')}$；
2. $\tfrac12\bigl(T_{AA'BB'}+T_{BB'AA'}\bigr)=T_{(AB)(A'B')}+T_{[AB][A'B']}$。

**Proposition (Spinor Representation of Each Part，二阶张量各部分的旋量表示)**

1. 对于 $T$ 的迹部分：

   $$T_{[AB][A'B']}=\tfrac14\,\varepsilon_{AB}\,\bar\varepsilon_{A'B'}\,T,$$

   其中 $T$ 为 $T_{AA'BB'}$ 作为 $V$ 上二阶张量的迹，即

   $$T=g^{ab}T_{ab}.$$

2. 对于 $T_{AA'BB'}$ 的无迹反对称部分：

   $$T_{(AB)[A'B']}=\phi_{AB}\,\bar\varepsilon_{A'B'},\qquad
   \phi_{AB}=\tfrac12 T_{(AB)A'}{}^{A'};$$

   $$T_{[AB](A'B')}=\varepsilon_{AB}\,\psi_{A'B'},\qquad
   \psi_{A'B'}=\tfrac12 T_A{}^A{}_{(A'B')}.$$

3. 无迹对称部分：$T_{(AB)(A'B')}$。

**Proof.**

$\dim\Lambda^2W^*=1$，故若 $X_{A'B'}$ 反对称，则 $X_{A'B'}=\lambda\varepsilon_{A'B'}$；用 $\varepsilon^{A'B'}$ 缩并得 $2\lambda=X_{A'B'}\varepsilon^{A'B'}$。反过来，对任意 $X_{A'B'}$，与 $\varepsilon^{A'B'}$ 缩并只留下其反对称部分（对称部分与 $\varepsilon$ 缩并为零）。

1. $T_{[AB][A'B']}$ 关于两对指标都反对称，故 $T_{[AB][A'B']}=\lambda\,\varepsilon_{AB}\bar\varepsilon_{A'B'}$。用 $\varepsilon^{AB}\bar\varepsilon^{A'B'}$ 缩并，左边只剩这一块，且

   $$T_{AA'BB'}\varepsilon^{AB}\bar\varepsilon^{A'B'}=g^{ab}T_{ab}=T,$$

   右边为 $\lambda\,\varepsilon_{AB}\varepsilon^{AB}\bar\varepsilon_{A'B'}\bar\varepsilon^{A'B'}=4\lambda$，故 $\lambda=T/4$。

2. $T_{(AB)[A'B']}$ 只关于 $A'B'$ 反对称，故 $T_{(AB)[A'B']}=\phi_{AB}\bar\varepsilon_{A'B'}$，其中 $\phi_{AB}$ 关于 $AB$ 对称。用 $\bar\varepsilon^{A'B'}$ 缩并：左边 $=T_{(AB)A'B'}\bar\varepsilon^{A'B'}$，右边 $=2\phi_{AB}$，故

   $$\phi_{AB}=\tfrac12T_{(AB)C'}{}^{C'}=\tfrac12T_{(AB)A'}{}^{A'}.$$

3. 同理，$T_{[AB](A'B')}$ 只关于 $AB$ 反对称，故 $T_{[AB](A'B')}=\varepsilon_{AB}\psi_{A'B'}$；用 $\varepsilon^{AB}$ 缩并得

   $$\psi_{A'B'}=\tfrac12T_A{}^A{}_{(A'B')}.$$

4. 余项 $T_{(AB)(A'B')}$ 关于两对指标都对称，且与 $\varepsilon^{AB}$、$\bar\varepsilon^{A'B'}$ 缩并皆为零，即无迹。

∎

## 第三章 $\operatorname{SL}(2,\mathbb{C})$ 旋量与 $\operatorname{SU}(2)$ 旋量

### 3.1 旋量空间上的 Hermitian 内积结构

**Definition (Hermitian Inner Product，Hermitian 内积)**

映射 $\langle\cdot,\cdot\rangle:W\times W\to\mathbb{C}$ 称为 $W$ 上的一个 Hermitian 内积，若满足

1. 共轭线性：对第一个变量反线性，对第二个变量线性。
2. 共轭对称性：$\langle\xi,\rho\rangle=\overline{\langle\rho,\xi\rangle}$；
3. 正定性：$\langle\xi,\xi\rangle\ge0$，等号当且仅当 $\xi=0$ 时成立。

**Definition ($\operatorname{SU}(2)$ Spinor，$\operatorname{SU}(2)$ 旋量)**

$(W,\varepsilon_{AB})$ 中的旋量称为 $\operatorname{SL}(2,\mathbb{C})$ 旋量。若再给定 $G_{AA'}\in W\otimes\overline{W}$，使得如下定义的

$$\langle\xi,\rho\rangle=G_{AA'}\,\rho^A\,\bar\xi^{A'}$$

共轭线性映射 $\langle\cdot,\cdot\rangle:W\times W\to\mathbb{C}$ 成为了 $W$ 上的一个 Hermitian 内积。

并且 $G_{AA'}$ 还满足与 $\varepsilon_{AB}$ 的相容性条件

$$\bar\varepsilon^{A'B'}\,G_{AA'}\,G_{B'B}=\varepsilon_{AB}.$$

则称 $W$ 上给定了一个 $\operatorname{SU}(2)$ 结构，相应的旋量称为 $\operatorname{SU}(2)$ 旋量；

**Remark**

1. 由共轭对称性条件

   $$\overline{G_{AA'}\rho^A\bar\xi^{A'}}=\overline{G_{AA'}}\xi^A\bar\rho^{A'}=G_{AA'}\xi^A\bar\rho^{A'},$$

   可得 $G_{AA'}$ 为 $V$ 中的一个实矢量。

2. 又因为

   $$g^{AA'BB'}G_{AA'}G_{BB'}
   =\varepsilon^{AB}\bar\varepsilon^{A'B'}G_{AA'}G_{BB'}
   =\varepsilon^{AB}\varepsilon_{AB}=2,$$

   且 $\langle\xi,\xi\rangle>0$（对任意类光矢量 $\xi$），于是 $G_{AA'}$ 是一个指向未来的类时矢量。

记

$$G_{AA'}=\sqrt2\,t_{AA'},$$

其中 $t_{AA'}$ 为一个未来指向的单位类时矢量，那么 $G_{AA'}$ 的物理意义可解释为选定一个局部惯性观测者；$\operatorname{SU}(2)$ 则是相对于观察者 $t$ 的空间转动群的二重覆盖（不含 Boost 成分）。

**Definition ($\dagger$ Operation，$\dagger$ 操作)**

取 $T^A{}_B\in W\otimes W^*$ 为 $(W,\varepsilon_{AB},G_{AA'})$ 上的一个线性变换，定义 $T^A{}_B$ 的伴随 $T^{\dagger A}{}_B$ 为满足

$$\langle T^\dagger\xi,\rho\rangle=\langle\xi,T\rho\rangle\qquad(\forall\,\xi,\rho\in W)$$

的 $W$ 上的线性映射，称为 $T^A{}_B$ 的伴随。

**Remark**

由 Riesz 表示定理，$T^{\dagger A}{}_B$ 必然存在且唯一（$W$ 为有限维复线性空间），并且下面的命题给出了这个伴随的具体形式。

**Proposition (Explicit Form of the $\dagger$ Operation，$\dagger$ 操作的具体形式)**

$$T^{\dagger A}{}_B=(-G^{AA'})\,G_B{}^{B'}\,\overline{T^{A'}{}_{B'}}.$$

**Proof.**

由 $\langle T^\dagger\xi,\rho\rangle=\langle\xi,T\rho\rangle$ 逐项比较系数：

$$G_{A'C}\overline{T^{\dagger A'}{}_{B}}\,\bar\xi^B\rho^C
=G_{A'C}\bar\xi^{A'}T^C{}_D\rho^D,$$

故

$$\overline{T^{\dagger D'}{}_{A'}}\,G_{D'C}=G_{A'D}T^D{}_C.$$

两端乘 $G^{CE}$ 并用 $G_{D'C}G^{CE}=\delta_{D'}{}^{E}$，再取共轭并用 $G$ 的 Hermitian 性，即得

$$T^{\dagger A}{}_B=G^{CA}\,\overline{T^D{}_C}\,G_{DB},$$

与题中断言的形式等价：二者只差一次用 $\varepsilon$ 换缩并位置，而 $\varepsilon^{AB}\varepsilon_{BC}=-\delta^A{}_C$，故负号由约定给出。

∎

可以进一步把 $\dagger$ 操作推广到一般的旋量型张量上。

**Definition (Dotted Index Map，点号映射)**

若旋量型张量的形式如下

$$T^{\cdots\dot s_1\cdots\dot s_k\cdots}{}_{\cdots\dot t_1\cdots\dot t_l\cdots},$$

即有 $k$ 个 $\overline{W}$ 指标与 $l$ 个 $\overline{W}^*$ 指标，定义点号映射

$$\tau\Bigl(T^{\cdots\dot s_1\cdots\dot s_k\cdots}{}_{\cdots\dot t_1\cdots\dot t_l\cdots}\Bigr)
:=(-G^{\dot s_i}{}_{s_i'})\,G_{\dot t_j}{}^{t_j'}\,
\overline{T^{\cdots s_1'\cdots s_k'\cdots}{}_{\cdots t_1'\cdots t_l'\cdots}},$$

即用 $k$ 个 $-G$ 将 $\overline{W}$ 指标替换为带点指标，用 $l$ 个 $G$ 将 $\overline{W}^*$ 指标替换为带点指标。

**Proposition (Compatibility with Raising and Lowering，点号映射与升降指标相容)**

点号映射 $\tau$ 把右手旋量度规送到左手旋量度规：

$$\tau(\bar\varepsilon_{A'B'})=\varepsilon_{\dot A\dot B},\qquad
\tau(\bar\varepsilon^{A'B'})=\varepsilon^{\dot A\dot B}.$$

因此 $\tau$ 与升降指标、缩并都交换：对任意旋量型张量 $T$，

$$\tau\bigl(\bar\varepsilon^{A'B'}T_{B'\cdots}\bigr)=\varepsilon^{\dot A\dot B}\tau(T)_{\dot B\cdots},
\qquad
\tau\bigl(\bar\varepsilon_{A'B'}T^{B'\cdots}\bigr)=\varepsilon_{\dot A\dot B}\tau(T)^{\dot B\cdots}.$$

特别地，缩并在点号映射下不变：

$$\psi_{A'}\phi^{A'}=\psi_{\dot A}\phi^{\dot A}.$$

**Proof.**

由相容性条件 $\bar\varepsilon^{A'B'}G_{A'A}G_{B'B}=\varepsilon_{AB}$，两端乘 $G^{-1}\otimes G^{-1}$ 得

$$\bar\varepsilon^{A'B'}=\varepsilon_{\dot A\dot B}\,G^{\dot A}{}_{A'}\,G^{\dot B}{}_{B'},$$

右端正是 $\tau(\bar\varepsilon^{A'B'})$。降指标版本由对上式取逆得到。于是 $\tau$ 把每一个 $\bar\varepsilon$ 缩并换成一次 $\varepsilon$ 缩并，故与升降、缩并都交换；取 $T=\phi$ 即得 $\psi_{A'}\phi^{A'}=\psi_{\dot A}\phi^{\dot A}$。

∎

**Definition ($\dagger$ Operation，$\dagger$ 操作)**

对于只有 $W$ 或 $W^*$ 指标的张量，定义 $\dagger$ 操作作用在上面为

$$\Bigl(T^{p_1\cdots p_k}{}_{q_1\cdots q_l}\Bigr)^{\dagger}
:=\tau\Bigl(\overline{T^{p_1\cdots p_k}{}_{q_1\cdots q_l}}\Bigr).$$

即取共轭与点号映射两个操作的复合。

**Remark**

1. $\dagger$ 是反线性映射：

   $$(\alpha T_1+\beta T_2)^\dagger=\bar\alpha\,T_1^\dagger+\bar\beta\,T_2^\dagger.$$

2. $T^{\dagger\dagger}=(-1)^sT$，其中 $s=k+l$ 为旋量指标个数。（注意 $\dagger$ 是逐指标作用的，因此只需验证单个指标 $\dagger$ 两次会出现符号即可。）

3. 若 $T^\dagger=T$，则称 $T$ 是 **Hermitian** 的；若 $T^\dagger=-T$，则称是反 Hermitian 的。

### 3.2 利用点号映射在 $W\otimes W$ 中讨论 $V$

利用点号映射 $\tau$，我们可以把含有 $\overline{W}$ 及 $\overline{W}^*$ 指标的旋量型张量全部映射为 $W$ 与 $W^*$ 指标的张量，我们保留点号，以示左右旋的区分。此时例如对于 $W\otimes\overline{W}$ 型张量，

$$\tau:W\otimes\overline{W}\longrightarrow W\otimes W,$$

就可以在 $W\otimes W$ 中讨论 Minkowski 空间 $V$。

**Lemma**

总可以取得合适的 $\varepsilon_1$ 与 $\varepsilon_2$ 使得

$$\varepsilon_1=\varepsilon_2{}^{\dagger}\quad\text{且}\quad \varepsilon_1{}^{\dagger}=-\varepsilon_2,$$

此时 $\{\varepsilon_1,\varepsilon_2\}=1$，即 $\varepsilon_{01}=+1$。

注意到下面这个性质

$$G_{A\dot A}=G_{A}{}^{A'}G_{\dot A A'}=\bar\varepsilon^{A'B'}G_{\dot AB'}G_{AA'}=\varepsilon_{A\dot A},$$

则 $G^{AA'}$ 决定的观测者

$$t^{AA'}=\frac{1}{\sqrt2}G^{AA'}.$$

那么

$$t^{A\dot A}=\frac{1}{\sqrt2}\varepsilon^{A\dot A}
=\frac{1}{\sqrt2}\bigl(\varepsilon^1\varepsilon^2-\varepsilon^2\varepsilon^1\bigr).$$

此时，$V$ 的基底即简化为

$$\begin{aligned}
t^{A\dot A}&=\frac{1}{\sqrt2}\bigl(\varepsilon_2\varepsilon_2{}^{\dagger}-\varepsilon_2{}^{\dagger}\varepsilon_2\bigr),\\
x^{A\dot A}&=\frac{1}{\sqrt2}\bigl(-\varepsilon_2\varepsilon_2+\varepsilon_2{}^{\dagger}\varepsilon_2{}^{\dagger}\bigr),\\
y^{A\dot A}&=\frac{1}{\sqrt2}\bigl(-\varepsilon_2\varepsilon_2-\varepsilon_2{}^{\dagger}\varepsilon_2{}^{\dagger}\bigr),\\
z^{A\dot A}&=\frac{1}{\sqrt2}\bigl(\varepsilon_2\varepsilon_2{}^{\dagger}+\varepsilon_2{}^{\dagger}\varepsilon_2\bigr).
\end{aligned}$$

特别的

1. $g_{A\dot AB\dot B}=\varepsilon_{AB}\varepsilon_{\dot A\dot B}$；
2. $e_{A\dot AB\dot BC\dot CD\dot D}=\mathrm{i}\bigl(\varepsilon_{AB}\varepsilon_{CD}\varepsilon_{\dot A\dot C}\varepsilon_{\dot B\dot D}-\varepsilon_{\dot A\dot B}\varepsilon_{\dot C\dot D}\varepsilon_{AC}\varepsilon_{BD}\bigr)$；

**Proposition (Properties of Spatial Tensors，空间张量的性质)**

设 $T_{AA'BB'}$ 相对于 $t_{AA'}$ 是空间张量，即

$$t^{AA'}T_{AA'BB'}=0,\qquad t^{BB'}T_{AA'BB'}=0.$$

则其点号形式满足

$$T_{A\dot A}{}^{B\dot B}=T_{(A\dot A)}{}^{(B\dot B)},\qquad
T^{\dagger}=(-1)^sT,$$

其中 $s$ 是 $T$ 的张量指标个数。

**Proposition ($\operatorname{SU}(2)$ Group，$\operatorname{SU}(2)$ 群)**

由所有 $U^A{}_B\in\operatorname{SL}(2,\mathbb{C})$ 且满足

$$G_{A'A}\,\bar U^{A'}{}_{B'}\,U^A{}_B=G_{B'B}$$

的元素组成的集合构成一个 $\operatorname{SU}(2)$ 群；

$$\operatorname{SU}(2)=\{U^A{}_B\in\operatorname{SL}(2,\mathbb{C}):\
\langle U\xi,U\rho\rangle=\langle\xi,\rho\rangle
\ \ \forall\,\xi,\rho\in W\}.$$

**Proof.**

设 $\xi,\rho\in W$，则 $(U\xi)^A=U^A{}_B\xi^B$，$\overline{(U\xi)^{A'}}=\bar U^{A'}{}_{B'}\bar\xi^{B'}$，于是

$$\begin{aligned}
\langle U\xi,U\rho\rangle
&=G_{A'A}\,U^A{}_B\rho^B\,\bar U^{A'}{}_{B'}\bar\xi^{B'}\\
&=\bigl(G_{A'A}\bar U^{A'}{}_{B'}U^A{}_B\bigr)\rho^B\bar\xi^{B'}\\
&=G_{B'B}\,\rho^B\bar\xi^{B'}
=\langle\xi,\rho\rangle,
\end{aligned}$$

故在变换 $U$ 下内积保持不变，即 $U^A{}_B$ 为酉变换；又 $U\in\operatorname{SL}(2,\mathbb{C})$ 给出 $\det U=1$，故 $U^A{}_B\in\operatorname{SU}(2)$。

∎

**Theorem (Double Cover of $\operatorname{SU}(2)\to\operatorname{SO}(3)$，$\operatorname{SU}(2)\to\operatorname{SO}(3)$ 的二重覆盖)**

设 $U^A{}_B\in\operatorname{SU}(2)$，则

$$R^{A'}{}_{AB'}{}_{B}=\bar U^{A'}{}_{B'}\,U^A{}_B$$

是 $\operatorname{SO}(3)$ 的群元；并且映射 $U\mapsto R$ 给出 $\operatorname{SU}(2)\to\operatorname{SO}(3)$ 的二重覆盖，与 $\operatorname{SL}(2,\mathbb{C})\to L^\uparrow_+$ 的二重覆盖平行。

---

## 第四章 弯曲时空中的旋量场

本章把旋量分析从“代数”推进到“微分”：先给出自旋结构与旋量型张量丛的定义，再把 Levi-Civita 联络沿二重覆叠拉回到自旋主丛上，得到**自旋联络**，最后写出任意 $(k,l;k',l')$ 型旋量型张量场的协变导数，并证明它的几条基本性质。

---

### 4.1 自旋结构与旋量丛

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

![交换图：自旋结构二重覆叠](assets/posts/spinor-structure.svg)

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

### 4.2 自旋联络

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

### 4.3 旋量场的协变导数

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
